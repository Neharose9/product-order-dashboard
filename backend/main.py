from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

products = [
    {
        "id": 1,
        "name": "iPhone 15",
        "sku": "IP001",
        "stock": 50,
        "status": "Active",
    },
      {
        "id": 2,
        "name": "iPad Pro",
        "sku": "IP002",
        "stock": 5,
        "status": "low stock",
    },
      {
        "id": 1,
        "name": "Macbook",
        "sku": "IP003",
        "stock": 60,
        "status": "Active",
    }
]

@app.get("/products")
def get_products():
    return products


@app.post("/products")
def add_product(product: dict):
    product["id"] = len(products) + 1
    products.append(product)
    return product


@app.put("/products/{id}")
def update_product(id: int, updated_product: dict):
    for product in products:
        if product["id"] == id:
            product["name"] = updated_product["name"]
            product["sku"] = updated_product["sku"]
            product["stock"] = updated_product["stock"]
            product["status"] = updated_product["status"]

            return {
                "message": "Product updated",
                "product": product,
            }

    return {"message": "Product not found"}

orders = [
    {
        "id": "#1001",
        "customer": "John Doe",
        "amount": "₹5,000",
        "status": "Pending",
    },
    {
        "id": "#1002",
        "customer": "Sarah Wilson",
        "amount": "₹8,500",
        "status": "Processing",
    },
    {
        "id": "#1003",
        "customer": "David Miller",
        "amount": "₹12,000",
        "status": "Delivered",
    },
]
@app.get("/orders")
def get_orders():
    return orders


@app.post("/orders")
def add_order(order: dict):
    order["id"] = len(orders) + 1
    orders.append(order)
    return order