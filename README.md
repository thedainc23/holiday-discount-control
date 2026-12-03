# Holiday Discount Control

This Shopify app contains the `holiday-code-restriction` Shopify Function. It currently has two targets:

- `cart.lines.discounts.generate.run` for cart line discounts
- `cart.delivery-options.discounts.generate.run` for delivery discounts

## Development

Install dependencies from the app root:

```sh
npm install
```

Start a Shopify development preview:

```sh
npm run dev
```

## Deploy

From the app root, run:

```sh
npm run deploy
```

Shopify CLI builds the app and its extensions during deployment. Review the deployment summary and confirm any requested removals before releasing the new app version.

Deploying the function makes it available to the app. A merchant must still create and configure a discount that uses the function.
