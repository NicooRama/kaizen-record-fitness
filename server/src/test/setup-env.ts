import * as process from "process";

process.env.NODE_ENV='jest';

process.env.MONGO_URI="mongodb://localhost:27017/"
process.env.PORT="4000"
process.env.AUTH0_DOMAIN="test.auth0.local"
process.env.AUTH0_AUDIENCE="https://test.api"

process.env.X_API_KEY="test-api-key"
process.env.ADMIN_USER_IDS="auth0|test-admin"
