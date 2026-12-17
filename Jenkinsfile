
pipeline {
    agent any

    stages {
        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Clean Old Reports') {
            steps {
                bat 'if exist playwright-report rmdir /s /q playwright-report'
                bat 'if exist test-results rmdir /s /q test-results'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                bat 'npx playwright test'
            }
        }

        stage('Verify HTML Report') {
            steps {
                bat 'dir playwright-report /s'
                bat 'dir test-results /s'
            }
        }
    }

    post {
        always {
            publishHTML(target: [
                reportName: 'Playwright HTML Report',
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: false
            ])

            archiveArtifacts(
                artifacts: 'playwright-report/**/*, test-results/**/*',
                allowEmptyArchive: true
            )
        }
    }
}
