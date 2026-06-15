import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import LoadingMessage from "../components/LoadingMessage.jsx";
import PostForm from "../components/PostForm.jsx";
import { usePosts } from "../hooks/usePosts.js";

function PostFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const titleInputRef = useRef(null);

  const esEdicion = Boolean(id);

  const {
    obtenerDetallePost,
    agregarPost,
    actualizarPost
  } = usePosts();

  const [formData, setFormData] = useState({
    title: "",
    body: ""
  });

  const [loading, setLoading] = useState(false);
  const [loadingInitialData, setLoadingInitialData] = useState(esEdicion);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    const cargarPostParaEditar = async () => {
      if (!esEdicion) {
        return;
      }

      try {
        setLoadingInitialData(true);
        setError(null);

        const post = await obtenerDetallePost(id);

        setFormData({
          title: post?.title || "",
          body: post?.body || ""
        });
      } catch (error) {
        setError("No se pudieron cargar los datos del post a editar.");
      } finally {
        setLoadingInitialData(false);
      }
    };

    cargarPostParaEditar();
  }, [esEdicion, id, obtenerDetallePost]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const validarFormulario = () => {
    if (!formData.title.trim() || !formData.body.trim()) {
      setError("Completá el título y el contenido antes de guardar.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      if (esEdicion) {
        await actualizarPost(id, formData);
      } else {
        await agregarPost(formData);
      }

      navigate("/");
    } catch (error) {
      setError("Ocurrió un error al guardar el post. Intentá nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  if (loadingInitialData) {
    return <LoadingMessage text="Cargando formulario..." />;
  }

  return (
    <main className="container">
      <section className="form-card">
        <header className="form-header">
          <h1>{esEdicion ? "Editar publicación" : "Nueva publicación"}</h1>

          <p>
            {esEdicion
              ? "Modificá los datos del post seleccionado."
              : "Creá un nuevo post y agregalo al listado local."}
          </p>
        </header>

        <PostForm
          formData={formData}
          error={error}
          loading={loading}
          esEdicion={esEdicion}
          titleInputRef={titleInputRef}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={() => navigate("/")}
        />
      </section>
    </main>
  );
}

export default PostFormPage;