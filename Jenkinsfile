pipeline {
    agent any

    environment {
        NODE_VERSION = '20'
        BASE_URL = 'https://www.amazon.in'
        HEADLESS = 'true'
        CI = 'true'
        AMAZON_USERNAME = credentials('amazon-username')
        AMAZON_PASSWORD = credentials('amazon-password')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'node --version'
                sh 'npm ci'
                sh 'npx playwright install --with-deps chromium'
            }
        }

        stage('Typecheck') {
            steps {
                sh 'npm run typecheck'
            }
        }

        stage('Lint') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
            post {
                always {
                    archiveArtifacts artifacts: 'playwright-report/**, allure-results/**, test-results/**, logs/**', allowEmptyArchive: true
                }
            }
        }

        stage('Generate Allure Report') {
            steps {
                sh 'npm run allure:generate || true'
                allure includeProperties: false, jdk: '', results: [[path: 'allure-results']]
            }
            post {
                always {
                    archiveArtifacts artifacts: 'allure-report/**', allowEmptyArchive: true
                }
            }
        }
    }

    post {
        always {
            cleanWs()
        }
        failure {
            echo 'Pipeline failed. Check test-results and playwright-report artifacts.'
        }
        success {
            echo 'Pipeline completed successfully. Allure report published.'
        }
    }
}
