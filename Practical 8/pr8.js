const form =
    document.getElementById("productForm");

const productId =
    document.getElementById("productId");

const nameInput =
    document.getElementById("name");

const categoryInput =
    document.getElementById("category");

const priceInput =
    document.getElementById("price");

const quantityInput =
    document.getElementById("quantity");

const descriptionInput =
    document.getElementById("description");

const table =
    document.getElementById("productTable");

const message =
    document.getElementById("message");

const submitButton =
    document.getElementById("submitButton");


// ============================
// READ PRODUCTS
// ============================

async function loadProducts() 
{

    try 
    {

        const response =
            await fetch("/api/products");


        if (!response.ok) {

            throw new Error(
                "Unable to load products"
            );

        }


        const products =
            await response.json();


        table.innerHTML = "";


        if (products.length === 0) {

            table.innerHTML = `
                <tr>
                    <td colspan="7">
                        No products found.
                    </td>
                </tr>
            `;
            return;
        }
    }
    catch (error) {
        message.textContent = error.message;
    }
}