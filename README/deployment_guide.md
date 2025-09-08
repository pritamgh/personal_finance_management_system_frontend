Great — you're aligning everything professionally: deploying both backend and frontend via **GitHub Actions** for full CI/CD automation. Since your frontend is **Client-Side Rendered (CSR)** and can be statically exported, we’ll set up a GitHub Actions pipeline to:

---

## ✅ Goal

1. **Build** your Next.js + Chakra UI app
2. **Export** it as a static site (`npm run export`)
3. **Deploy** the output (`/out`) to **AWS S3**
4. **(Optional but recommended)**: Invalidate **CloudFront cache** so updates are instant

---

## 🧱 Pre-requisites

Before setting up GitHub Actions, you must:

### ✅ 1. Have AWS services ready

- ✅ An S3 bucket for frontend (e.g., `my-frontend-bucket`)
- ✅ Static website hosting enabled on that bucket
- ✅ CloudFront distribution pointing to the S3 bucket
- ✅ A valid SSL cert (if using a custom domain)
- ✅ (Optional) Route 53 setup for custom domain

---

### ✅ 2. Create an IAM user with proper permissions

Give the GitHub Actions pipeline programmatic access to S3 and CloudFront.

#### ✅ Create IAM user with:

- Programmatic access
- Permissions:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:*"],
      "Resource": [
        "arn:aws:s3:::your-bucket-name",
        "arn:aws:s3:::your-bucket-name/*"
      ]
    },
    {
      "Effect": "Allow",
      "Action": ["cloudfront:CreateInvalidation"],
      "Resource": "*"
    }
  ]
}
```

- Save:
  - `AWS_ACCESS_KEY_ID`
  - `AWS_SECRET_ACCESS_KEY`

---

### ✅ 3. Store Secrets in GitHub

Go to your GitHub repo → **Settings** → **Secrets and Variables** → **Actions** → Add:

| Secret Name                  | Value                             |
| ---------------------------- | --------------------------------- |
| `AWS_ACCESS_KEY_ID`          | IAM user's access key             |
| `AWS_SECRET_ACCESS_KEY`      | IAM user's secret                 |
| `AWS_REGION`                 | e.g. `us-east-1`                  |
| `S3_BUCKET_NAME`             | your bucket name                  |
| `CLOUDFRONT_DISTRIBUTION_ID` | (optional) for cache invalidation |

---

## 🔧 GitHub Actions: Workflow File

Create this file:

```bash
.github/workflows/deploy-frontend.yml
```

### 📄 `deploy-frontend.yml`

```yaml
name: Deploy Frontend to S3

on:
  push:
    branches:
      - main # or your deployment branch

jobs:
  build-and-deploy:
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
        run: npm install

      - name: Build static site
        run: |
          npm run build
          npm run export

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v2
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ${{ secrets.AWS_REGION }}

      - name: Upload to S3
        run: |
          aws s3 sync out/ s3://$S3_BUCKET --delete

      - name: Invalidate CloudFront cache
        if: env.CLOUDFRONT_ID != ''
        run: |
          aws cloudfront create-invalidation \
            --distribution-id $CLOUDFRONT_ID \
            --paths "/*"
```

---

## 🔁 What This Does

| Step                             | Action                                 |
| -------------------------------- | -------------------------------------- |
| `push to main`                   | Triggers the pipeline                  |
| `npm run build && export`        | Builds your static site                |
| `aws s3 sync`                    | Uploads it to your S3 bucket           |
| `cloudfront create-invalidation` | Refreshes CDN so you get fresh content |

---

## ✅ Final `next.config.js` for Static Export

Make sure you have this:

```js
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // Important if using <Image> in static export
  },
};

module.exports = nextConfig;
```

---

## 🔍 Verify Deployment

After pushing to `main`:

1. Go to GitHub → Actions → Check pipeline success
2. Visit your S3/static site or custom domain
3. Confirm your frontend is updated

---

## 💡 Extras (Optional Enhancements)

### ➕ Add cache-control headers for S3

In the `aws s3 sync` step:

```bash
aws s3 sync out/ s3://$S3_BUCKET --delete --cache-control "max-age=0, no-cache, no-store, must-revalidate"
```

### ➕ Auto-deploy from feature branches?

You can set a condition to only deploy from `main`, `production`, etc.

---

## ✅ You're All Set

By doing this:

- You’ll get **automated frontend deployments**
- Just **push to GitHub**, and your static site will be rebuilt + deployed
- Clean, scalable, no manual work

---

Would you like me to:

- Generate a minimal working repo structure?
- Help you test the CloudFront cache invalidation?
- Show how to set up a dev preview deployment too?

Let me know!
