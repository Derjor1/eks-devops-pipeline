pipeline {
    agent any

    environment {
        AWS_REGION     = 'us-east-2'
        AWS_ACCOUNT_ID = '883627150323'
        ECR_REPO       = 'eks-devops-app'
        IMAGE_TAG      = "${BUILD_NUMBER}"
        ECR_URI        = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/${ECR_REPO}"
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh '''
                    # Move into application directory
                    cd app

                    # Build linux/amd64 image (matches EKS worker nodes)
                    # --load places built image into local Docker engine
                    docker buildx build \
                      --platform linux/amd64 \
                      -t $ECR_URI:$IMAGE_TAG \
                      --load .
                '''
            }
        }

        stage('Login to ECR') {
            steps {
                sh '''
                    # Authenticate Docker to ECR
                    aws ecr get-login-password --region $AWS_REGION | \
                    docker login \
                      --username AWS \
                      --password-stdin \
                      $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com
                '''
            }
        }

        stage('Push Docker Image') {
            steps {
                sh '''
                    # Tag latest in addition to immutable build number tag
                    docker tag $ECR_URI:$IMAGE_TAG $ECR_URI:latest

                    # Push both tags
                    docker push $ECR_URI:$IMAGE_TAG
                    docker push $ECR_URI:latest
                '''
            }
        }

        stage('Deploy to EKS') {
            steps {
                sh '''
                    # Refresh kubeconfig inside Jenkins agent
                    aws eks update-kubeconfig \
                      --region $AWS_REGION \
                      --name eks-devops-cluster

                    # Update deployment image to newly built image
                    kubectl set image deployment/eks-devops-app \
                      eks-devops-app=$ECR_URI:$IMAGE_TAG

                    # Wait for rollout to finish
                    kubectl rollout status deployment/eks-devops-app
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    kubectl get pods
                    kubectl get svc
                    kubectl get hpa
                '''
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully'
        }

        failure {
            echo 'Pipeline failed - investigate build, push, or deployment stage'
        }
    }
}
