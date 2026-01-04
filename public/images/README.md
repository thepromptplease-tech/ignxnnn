# Product Images Directory

This folder is used to store local product images for the IGNXN marketplace.

## Setup Instructions

1.  Create a subfolder named `products` inside this directory: `public/images/products/`.
2.  Add your lighter images to that folder (e.g., `my-lighter.jpg`).
3.  Update `data/products.ts` to reference these images:
    ```typescript
    image: '/images/products/my-lighter.jpg'
    ```