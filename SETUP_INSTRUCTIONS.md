# Product Images & Git Setup

Since I cannot create folders directly, please follow these steps to set up your local environment for product images.

## 1. Create the Images Folder

Create the following folder structure in your project root:

```
public/
  └── images/
      └── products/
```

## 2. Add Your Photos

Place your lighter product images inside `public/images/products/`.  
Example: `public/images/products/neon-lighter.jpg`

## 3. Update `data/products.ts`

Open `data/products.ts` and update the `image` property for your products to point to these files.

```typescript
// Example inside data/products.ts
{
  id: 'LIG-001',
  name: 'Ignis Prime',
  // ...
  image: '/images/products/neon-lighter.jpg' // Path starts from public root
}
```