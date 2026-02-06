export function createProduct(req, res) {
    console.log(req.user)
    res.json ( {
        message: "Product created successfully"
    })

}