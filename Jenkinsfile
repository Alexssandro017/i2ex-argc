pipeline {
    agent any

    environment {
        COMPOSE_PROJECT = "i2ex-argc"
    }

    stages {
        stage('Detener servicios') {
            steps {
                bat "docker compose -p %COMPOSE_PROJECT% down || exit /b 0"
            }
        }

        stage('Eliminar imagenes previas') {
            steps {
                bat '''
                    for /f "tokens=*" %%i in ('docker images --filter "label=com.docker.compose.project=%COMPOSE_PROJECT%" -q') do (
                        docker rmi -f %%i
                    )
                    exit /b 0
                '''
            }
        }

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build & Deploy') {
            steps {
                bat "docker compose -p %COMPOSE_PROJECT% up --build -d"
            }
        }
    }

    post {
        success { echo "Pipeline ejecutado con éxito." }
        failure { echo "Pipeline falló." }
        always  { echo "Pipeline finalizado." }
    }
}
