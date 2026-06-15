import { createContext, useCallback, useEffect, useMemo, useReducer } from "react";
import {
  crearPost,
  editarPost,
  eliminarPost,
  obtenerPostPorId,
  obtenerPosts
} from "../services/posts.service.js";

export const PostsContext = createContext(null);

const initialState = {
  posts: [],
  loading: true,
  error: null,
  initialized: false
};

function postsReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return {
        ...state,
        loading: true,
        error: null
      };

    case "FETCH_SUCCESS":
      return {
        ...state,
        posts: action.payload,
        loading: false,
        error: null,
        initialized: true
      };

    case "FETCH_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
        initialized: true
      };

    case "ADD_POST":
      return {
        ...state,
        posts: [action.payload, ...state.posts]
      };

    case "UPDATE_POST":
      return {
        ...state,
        posts: state.posts.map((post) =>
          Number(post.id) === Number(action.payload.id)
            ? action.payload
            : post
        )
      };

    case "UPSERT_POST": {
      const exists = state.posts.some(
        (post) => Number(post.id) === Number(action.payload.id)
      );

      if (exists) {
        return {
          ...state,
          posts: state.posts.map((post) =>
            Number(post.id) === Number(action.payload.id)
              ? action.payload
              : post
          )
        };
      }

      return {
        ...state,
        posts: [action.payload, ...state.posts]
      };
    }

    case "DELETE_POST":
      return {
        ...state,
        posts: state.posts.filter(
          (post) => Number(post.id) !== Number(action.payload)
        )
      };

    default:
      return state;
  }
}

export function PostsProvider({ children }) {
  const [state, dispatch] = useReducer(postsReducer, initialState);

  const cargarPosts = useCallback(async () => {
    try {
      dispatch({ type: "FETCH_START" });

      const data = await obtenerPosts();

      dispatch({
        type: "FETCH_SUCCESS",
        payload: data
      });
    } catch (error) {
      dispatch({
        type: "FETCH_ERROR",
        payload: "No se pudieron cargar las publicaciones. Intentá nuevamente."
      });
    }
  }, []);

  useEffect(() => {
    cargarPosts();
  }, [cargarPosts]);

  const obtenerPostLocal = useCallback(
    (id) => {
      return state.posts.find((post) => Number(post.id) === Number(id));
    },
    [state.posts]
  );

  const obtenerDetallePost = useCallback(
    async (id) => {
      const postLocal = obtenerPostLocal(id);

      if (postLocal) {
        return postLocal;
      }

      const postApi = await obtenerPostPorId(id);

      dispatch({
        type: "UPSERT_POST",
        payload: postApi
      });

      return postApi;
    },
    [obtenerPostLocal]
  );

  const agregarPost = useCallback(
    async (post) => {
      const nuevoPostApi = await crearPost({
        ...post,
        userId: 1
      });

      const idRepetido = state.posts.some(
        (postExistente) => Number(postExistente.id) === Number(nuevoPostApi.id)
      );

      const nuevoPost = idRepetido
        ? {
            ...nuevoPostApi,
            id:
              Math.max(
                ...state.posts.map((postExistente) =>
                  Number(postExistente.id)
                ),
                0
              ) + 1
          }
        : nuevoPostApi;

      dispatch({
        type: "ADD_POST",
        payload: nuevoPost
      });

      return nuevoPost;
    },
    [state.posts]
  );

  const actualizarPost = useCallback(
  async (id, post) => {
    const postParaEstado = {
      ...post,
      id: Number(id),
      userId: post.userId || 1
    };

    try {
      const postActualizado = await editarPost(id, postParaEstado);

      dispatch({
        type: "UPDATE_POST",
        payload: postActualizado
      });

      return postActualizado;
    } catch (error) {
      dispatch({
        type: "UPDATE_POST",
        payload: postParaEstado
      });

      return postParaEstado;
    }
  },
  []
);

  const borrarPost = useCallback(async (id) => {
    await eliminarPost(id);

    dispatch({
      type: "DELETE_POST",
      payload: id
    });
  }, []);

  const value = useMemo(
    () => ({
      posts: state.posts,
      loading: state.loading,
      error: state.error,
      initialized: state.initialized,
      cargarPosts,
      obtenerPostLocal,
      obtenerDetallePost,
      agregarPost,
      actualizarPost,
      borrarPost
    }),
    [
      state.posts,
      state.loading,
      state.error,
      state.initialized,
      cargarPosts,
      obtenerPostLocal,
      obtenerDetallePost,
      agregarPost,
      actualizarPost,
      borrarPost
    ]
  );

  return (
    <PostsContext.Provider value={value}>
      {children}
    </PostsContext.Provider>
  );
}