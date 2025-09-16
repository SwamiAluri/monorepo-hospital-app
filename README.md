
# Eye Hospital Management System

## AWS RDS (Postgres) Deployment Notes

- **RDS Endpoint & Credentials:** Store DB credentials in AWS Secrets Manager. Retrieve them in your deployment pipeline or inject as environment variables. Never commit secrets to code or repo.
- **SSL:** RDS enforces TLS. Use `Ssl Mode=Require;Trust Server Certificate=false;` and provide CA verification. If you can't validate CA, use `Trust Server Certificate=true` (less secure).
	- Example connection string:
		```
		Host=mydb.xxxxxxx.us-east-1.rds.amazonaws.com;Port=5432;Database=authdb;Username=admin;Password=<secret>;Ssl Mode=Require;Trust Server Certificate=false;
		```
- **Network:** Ensure your app/container host can reach the RDS endpoint in the VPC. Use private subnets or a bastion host as needed.
- **Connection Pooling:** Npgsql supports pooling. Adjust `Max Pool Size` if required.
- **Backups & Monitoring:** Use RDS automated backups and CloudWatch metrics for monitoring.
- **IAM Authentication (optional):** RDS supports IAM auth tokens for passwordless access. Retrieve tokens and set `Username`/`Password` accordingly.
- **Migrations:** Run EF Core migrations from CI/CD or a dedicated migration job during deployment. Avoid running migrations from multiple app instances in production.
