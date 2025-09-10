Perfect — let's walk through **step-by-step** how to fully set up your **Next.js static site deployment to AWS using S3 + CloudFront + GitHub Actions**.

---

## 🎯 Goal

Deploy your **Next.js (CSR) + Chakra UI frontend** to:

- **S3** (for static website hosting)
- **CloudFront** (for CDN + HTTPS + performance)
- **GitHub Actions** (for CI/CD on `git push`)

---

## 🔧 STEP 1: Create & Configure the S3 Bucket

### ✅ 1.1 Create the Bucket

- Go to [S3 Console](https://s3.console.aws.amazon.com/s3/)
- Click **Create bucket**
- **Bucket name**: `my-frontend-bucket` (use your project/app name)
- **Region**: Choose the same as your backend (e.g., `us-east-1`)

### ✅ 1.2 Disable Block Public Access

- Uncheck **“Block all public access”**
- Acknowledge the warning

### ✅ 1.3 Enable Static Website Hosting

- Open the bucket → **Properties** tab
- Scroll to **Static website hosting**
- Choose: `Enable`
- Index document: `index.html`
- Error document: `index.html` (for SPA routing)

### ✅ 1.4 Make Files Public (optional for direct S3 access)

- Go to **Permissions** tab
- Add this bucket policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicRead",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::my-frontend-bucket/*"
    }
  ]
}
```

> Replace `my-frontend-bucket` with your actual bucket name.

✅ Now your bucket can host static files and serve them via a public URL like:

```
http://my-frontend-bucket.s3-website-us-east-1.amazonaws.com
```

---

## 🌐 STEP 2: Create a CloudFront Distribution

### ✅ 2.1 Open [CloudFront Console](https://console.aws.amazon.com/cloudfront/)

- Click **Create distribution**
- **Origin domain**: Select your S3 bucket **(not the website endpoint)** — pick from the dropdown
- **Origin access control**:
  - Use **Origin Access Control (OAC)** (recommended)
  - Set `Viewer protocol policy: Redirect HTTP to HTTPS`

### ✅ 2.2 Default Cache Behavior

- Allow only `GET, HEAD`
- Cache policy: Use `CachingOptimized`
- Enable compression (gzip, Brotli)

### ✅ 2.3 Set Default Root Object

- `index.html`

### ✅ 2.4 Enable Custom Domain (optional)

- Add `Alternate domain name (CNAME)` like `www.yourdomain.com`
- Attach **ACM certificate** (must be in `us-east-1`)

### ✅ 2.5 Deploy

- It will give you a URL like:

```
https://d12345678.cloudfront.net
```

---

## 🔐 STEP 3: Secure S3 with OAC (Origin Access Control)

### ✅ 3.1 Restrict S3 Bucket Access

- In the S3 **Permissions** tab → Remove public access policy (if using CloudFront)

### ✅ 3.2 Allow CloudFront to Read from S3

- Use the CloudFront-generated OAC
- S3 Bucket Policy will look like this:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Service": "cloudfront.amazonaws.com"
      },
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::my-frontend-bucket/*",
      "Condition": {
        "StringEquals": {
          "AWS:SourceArn": "arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7"
        }
      }
    }
  ]
}
```

✅ Now only CloudFront can access your S3 files (better security).

---

## 🚀 STEP 4: Configure GitHub Actions

### ✅ 4.1 Add Secrets to GitHub Repo

Go to your GitHub repo → **Settings → Secrets and Variables → Actions** → Add:

| Secret Name                  | Value                  |
| ---------------------------- | ---------------------- |
| `AWS_ACCESS_KEY_ID`          | From IAM user          |
| `AWS_SECRET_ACCESS_KEY`      | From IAM user          |
| `AWS_REGION`                 | e.g., `us-east-1`      |
| `S3_BUCKET_NAME`             | your S3 bucket         |
| `CLOUDFRONT_DISTRIBUTION_ID` | e.g., `E1A2B3C4D5E6F7` |

---

### ✅ 4.2 Create Workflow File

In `.github/workflows/deploy-frontend.yml`:

```yaml
name: Deploy Frontend to S3 + CloudFront

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    env:
      AWS_REGION: ${{ secrets.AWS_REGION }}
      S3_BUCKET: ${{ secrets.S3_BUCKET_NAME }}
      CLOUDFRONT_ID: ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }}

    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Set up Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 18

      - name: Install dependencies
        run: npm ci

      - name: Build and Export
        run: |
          npm run build
          npm run export

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v2
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ${{ secrets.AWS_REGION }}

      - name: Sync to S3
        run: |
          aws s3 sync out/ s3://$S3_BUCKET --delete --cache-control "max-age=0, no-cache, no-store, must-revalidate"

      - name: Invalidate CloudFront
        run: |
          aws cloudfront create-invalidation \
            --distribution-id $CLOUDFRONT_ID \
            --paths "/*"
```

---

## 🧪 STEP 5: Test the CI/CD Pipeline

1. Push a commit to `main` branch
2. Go to GitHub → **Actions tab** → Watch the pipeline run
3. Once done:
   - Visit your **CloudFront URL** → Your app is live!
   - Wait \~2–3 mins if changes don’t show immediately (due to cache propagation)

---

## ✅ Optional: Setup Custom Domain (Route 53)

1. Register domain via Route 53 or another registrar
2. Create a **hosted zone** for your domain
3. Add **A Record (Alias)** pointing to CloudFront
4. Use **ACM Certificate (in `us-east-1`)** for HTTPS
5. Attach cert to CloudFront + enable HTTP → HTTPS redirect

---

## ✅ You're Fully Set Up

| Component              | Status                 |
| ---------------------- | ---------------------- |
| ✅ S3 Bucket           | Static hosting enabled |
| ✅ CloudFront          | CDN + HTTPS            |
| ✅ IAM User            | GitHub Actions access  |
| ✅ GitHub Actions      | Auto-deploy on push    |
| ✅ (Optional) Route 53 | Custom domain          |

---

## 📌 Next Steps / Add-ons

- ✅ Add staging/preview environment?
- ✅ Enable Incremental Static Regeneration (ISR)?
- ✅ Add monitoring (e.g. CloudWatch, Sentry)?
- ✅ Rollback support in S3 (keep older versions)?

---

Let me know if you'd like help **verifying your current setup**, generating a **Terraform/CloudFormation template**, or testing the deployment.

---

this is how I am also using in my Frontend. Now I want to deploy this frontend in AWS via Github actions. I am bit confused about how to do this? What will be the best strategy of deploying?
