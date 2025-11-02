.PHONY: build test clean deploy deploy-demo install help

install:
	@echo "📦 Installing dependencies..."
	@rustup target add wasm32-unknown-unknown
	@cargo install --locked stellar-cli
	@cd frontend && npm install

build:
	@echo "🔨 Building contracts..."
	@bash scripts/build.sh

test:
	@echo "🧪 Running tests..."
	@bash scripts/test.sh

clean:
	@echo "🧹 Cleaning build artifacts..."
	@cargo clean
	@rm -rf contracts/*/target
	@rm -f contracts/*/*.optimized.wasm
	@rm -f deployment-info.txt demo-accounts.txt

deploy:
	@echo "🚀 Deploying to Stellar Testnet..."
	@chmod +x scripts/deploy-testnet.sh
	@bash scripts/deploy-testnet.sh

deploy-demo:
	@echo "🎭 Setting up demo data..."
	@chmod +x scripts/setup-demo-data.sh
	@bash scripts/setup-demo-data.sh

dev-frontend:
	@echo "🌐 Starting frontend dev server..."
	@cd frontend && npm run dev

build-frontend:
	@echo "🏗️  Building frontend..."
	@cd frontend && npm run build

all: build test

help:
	@echo "Available commands:"
	@echo "  make install       - Install all dependencies"
	@echo "  make build         - Build smart contracts"
	@echo "  make test          - Run contract tests"
	@echo "  make clean         - Clean build artifacts"
	@echo "  make deploy        - Deploy contracts to testnet"
	@echo "  make deploy-demo   - Setup demo data after deployment"
	@echo "  make dev-frontend  - Start frontend development server"
	@echo "  make build-frontend - Build frontend for production"
	@echo "  make all           - Build and test contracts"
