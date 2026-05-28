async function comprar(produto, preco){
    const resposta = await fetch("/checkout", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            produto,
            preco
        })
    })

    const dados = await resposta.json()
    const stripe = Stripe("pk_test_51TazmnRy1rzcXsgB52ZUW1FENd5BMpPo4SBc6KDeX33XJUykvhCdhd6uxLds2KN7sf3yhOzAipedyoBBRziBJYl500pYn0Xz7V")
    stripe.redirectToCheckout({
        sessionId: dados.id
    })
}
