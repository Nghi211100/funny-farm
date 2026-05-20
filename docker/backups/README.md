# Database backups

```bash
# Manual backup
docker exec funny-farm-db pg_dump -U funnyfarm funnyfarm > ./backups/funnyfarm-$(date +%Y%m%d).sql

# Restore
cat ./backups/funnyfarm-YYYYMMDD.sql | docker exec -i funny-farm-db psql -U funnyfarm funnyfarm
```

Schedule daily backups via cron or your cloud provider.
