import { useState, useEffect } from "react";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [category, setCategory] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success"); // success ou danger
  const [showToast, setShowToast] = useState(false);

  const API_URL = "http://localhost:8000/api/products";

  // Função para exibir toast
  const showBootstrapToast = (message, type = "success") => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Buscar produtos
  const fetchProducts = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Erro ao buscar produtos");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Erro:", error);
      showBootstrapToast("Erro ao buscar produtos.", "danger");
    }
  };

  // Criar ou atualizar produto
  const saveProduct = async (e) => {
    e.preventDefault();

    // Validações
    if (price <= 0) {
      showBootstrapToast("O preço deve ser maior que 0.", "danger");
      return;
    }

    if (quantity < 0) {
      showBootstrapToast("A quantidade não pode ser negativa.", "danger");
      return;
    }

    if (!name.trim() || !description.trim() || !category.trim()) {
      showBootstrapToast("Preencha todos os campos corretamente.", "danger");
      return;
    }

    try {
      const method = editingId ? "PUT" : "POST";
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price, description, quantity, category }),
      });

      if (!response.ok) throw new Error("Erro ao salvar produto");

      // Limpar formulário
      setName("");
      setPrice("");
      setDescription("");
      setQuantity("");
      setCategory("");
      setEditingId(null);

      showBootstrapToast(
        editingId ? "Produto atualizado com sucesso!" : "Produto adicionado com sucesso!",
        "success"
      );

      fetchProducts();
    } catch (error) {
      console.error("Erro:", error);
      showBootstrapToast("Ocorreu um erro ao salvar o produto.", "danger");
    }
  };

  // Deletar produto
  const deleteProduct = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Erro ao deletar produto");
      showBootstrapToast("Produto deletado com sucesso!", "success");
      fetchProducts();
    } catch (error) {
      console.error("Erro:", error);
      showBootstrapToast("Erro ao deletar o produto.", "danger");
    }
  };

  // Preencher formulário para editar
  const editProduct = (product) => {
    setEditingId(product.id);
    setName(product.name);
    setPrice(product.price);
    setDescription(product.description);
    setQuantity(product.quantity);
    setCategory(product.category);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Gerenciamento de Produtos</h1>

      <form onSubmit={saveProduct} className="mb-4">
        <div className="row g-2 mb-2">
          <div className="col">
            <input
              type="text"
              className="form-control"
              placeholder="Nome do produto"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="col">
            <input
              type="number"
              className="form-control"
              placeholder="Preço"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="row g-2 mb-2">
          <div className="col">
            <input
              type="text"
              className="form-control"
              placeholder="Descrição"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <div className="col">
            <input
              type="number"
              className="form-control"
              placeholder="Quantidade"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />
          </div>
          <div className="col">
            <input
              type="text"
              className="form-control"
              placeholder="Categoria"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Botão centralizado e maior */}
        <div className="d-grid w-50 mx-auto">
          <button type="submit" className="btn btn-primary btn-lg">
            {editingId ? "Atualizar" : "Adicionar"} Produto
          </button>
        </div>
      </form>

      {products.length === 0 ? (
        <p className="text-center">Nenhum produto encontrado.</p>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Preço</th>
              <th>Descrição</th>
              <th>Quantidade</th>
              <th>Categoria</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>R${product.price}</td>
                <td>{product.description}</td>
                <td>{product.quantity}</td>
                <td>{product.category}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-1"
                    onClick={() => editProduct(product)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteProduct(product.id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Toast de feedback com ícones */}
      <div
        className={`toast align-items-center text-bg-${toastType} border-0 position-fixed bottom-0 end-0 m-3 ${showToast ? "show" : ""}`}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        style={{ minWidth: "250px" }}
      >
        <div className="d-flex">
          <div className="toast-body d-flex align-items-center">
            <i
              className={`bi me-2 ${
                toastType === "success" ? "bi-check-circle-fill" : "bi-x-circle-fill"
              }`}
              style={{ fontSize: "1.2rem" }}
            ></i>
            {toastMessage}
          </div>
          <button
            type="button"
            className="btn-close btn-close-white me-2 m-auto"
            onClick={() => setShowToast(false)}
          ></button>
        </div>
      </div>
    </div>
  );
}
