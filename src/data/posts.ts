// src/data/posts.ts
// Fuente única de verdad para todos los artículos del blog.
// Para agregar un artículo: añade un objeto al array, el resto es automático.

export interface Post {
  title:     string;
  author:    string;
  excerpt:   string;
  date:      string;
  category:  string;
  href:      string;
  imageUrl?: string;
  readTime?: number;
  content:   string;
}

export function getSlug(post: Post): string {
  return post.href.replace(/^\/blog\//, "");
}

export const posts: Post[] = [

  // ── DESIGN ────────────────────────────────────────────────────
  {
    title:    "Cómo la IA está transformando el diseño web en 2025",
    author:   "Alexia Castro",
    excerpt:  "Las herramientas generativas como Midjourney y Figma AI han redefinido el flujo de trabajo de diseño. Exploramos qué ha cambiado y qué esperar.",
    date:     "10 Jun 2025",
    category: "Design",
    href:     "/blog/ia-diseno-web",
    imageUrl: "/images/1747258919321_6312-ia-programacion-mgpanel-portada-AXF.jpg",
    readTime: 5,
    content: `
      <p>El diseño web nunca ha sido estático, pero la irrupción de herramientas de IA generativa en 2024-2025 representa un salto cualitativo sin precedentes. Midjourney, Figma AI, Adobe Firefly y decenas de herramientas más han pasado de ser curiosidades a parte del flujo de trabajo diario.</p>

      <h2>El antes y el después de Figma AI</h2>
      <p>Figma siempre fue la herramienta colaborativa por excelencia. Con la integración de IA, el proceso de diseño se ha acelerado dramáticamente. Funciones como "Make Design" permiten generar layouts completos a partir de una descripción de texto. Para un diseñador senior, esto significa menos tiempo en tareas mecánicas y más en decisiones estratégicas.</p>

      <h2>Midjourney como herramienta de exploración conceptual</h2>
      <p>El uso más valioso de Midjourney en diseño web no es generar imágenes finales, sino como generador de moodboards y referencias visuales. En minutos se pueden explorar decenas de direcciones estéticas que antes requerirían horas de búsqueda en Pinterest o Behance.</p>

      <h2>El nuevo rol del diseñador</h2>
      <p>El criterio estético, la comprensión del usuario y la dirección artística se vuelven más importantes que la velocidad de ejecución técnica. Los diseñadores que prosperan son los que usan la IA como multiplicador de su capacidad creativa.</p>

      <h2>Herramientas imprescindibles en 2025</h2>
      <p>Más allá de Figma y Midjourney, el stack incluye: Framer con IA para prototipado rápido, Uizard para convertir bocetos en wireframes, Galileo AI para generar interfaces completas desde descripciones, y Builder.io para traducir diseños a código automáticamente.</p>

      <h2>El problema de la homogeneización estética</h2>
      <p>Cuando todos usan las mismas herramientas con prompts similares, los diseños empiezan a parecerse. Los mejores diseñadores de 2025 son los que usan la IA como punto de partida, no como destino final.</p>

      <h2>Conclusión</h2>
      <p>La IA no está reemplazando el diseño web; está redefiniendo qué significa diseñar. El diseñador del futuro es un director creativo que sabe hablar con máquinas.</p>
    `,
  },

  // ── DEVELOPMENT ───────────────────────────────────────────────
  {
    title:    "Construyendo APIs con FastAPI y modelos de lenguaje",
    author:   "Laura Melgar",
    excerpt:  "FastAPI es un marco web moderno, rápido (de alto rendimiento) para crear API con Python basadas en sugerencias de tipos estándar de Python.",
    date:     "18 Jun 2025",
    category: "Development",
    href:     "/blog/fastapi-llm",
    imageUrl: "/images/apifirst1.webp",
    readTime: 8,
    content: `
      <p>FastAPI se ha convertido en el framework de referencia para construir APIs en Python cuando el rendimiento y la tipificación estricta son prioridades. Combinarlo con LLMs permite crear servicios inteligentes que responden en tiempo real.</p>

      <h2>¿Por qué FastAPI?</h2>
      <p>FastAPI está construido sobre Starlette y Pydantic. Esto se traduce en tres ventajas: rendimiento comparable a NodeJS y Go, documentación OpenAPI automática, y validación de tipos en tiempo de ejecución sin código extra.</p>

      <h2>Configurando el entorno</h2>
      <p>Para este tutorial necesitarás Python 3.11+, FastAPI, Uvicorn y la biblioteca del proveedor de LLM que prefieras.</p>
      <pre><code>pip install fastapi uvicorn openai python-dotenv</code></pre>

      <h2>Estructura básica del proyecto</h2>
      <p>Una API mínima que expone un endpoint de chat:</p>
      <pre><code>from fastapi import FastAPI
from pydantic import BaseModel
from openai import AsyncOpenAI

app = FastAPI()
client = AsyncOpenAI()

class ChatRequest(BaseModel):
    message: str
    model: str = "gpt-4o-mini"

@app.post("/chat")
async def chat(req: ChatRequest):
    response = await client.chat.completions.create(
        model=req.model,
        messages=[{"role": "user", "content": req.message}],
    )
    return {"reply": response.choices[0].message.content}</code></pre>

      <h2>Streaming de respuestas</h2>
      <p>El streaming permite mostrar tokens en tiempo real con StreamingResponse, mejorando la percepción de velocidad cuando el modelo genera respuestas largas.</p>

      <h2>Despliegue</h2>
      <p>Para producción, Uvicorn detrás de Nginx es la configuración más común. Plataformas como Railway, Fly.io o Google Cloud Run permiten desplegar en minutos.</p>

      <h2>Conclusión</h2>
      <p>FastAPI y los LLMs son una combinación potente. La asincronía nativa de FastAPI encaja perfectamente con la naturaleza de las llamadas a LLMs.</p>
    `,
  },

  // ── AI/ML ─────────────────────────────────────────────────────
  {
    title:    "Introducción práctica a Embeddings y RAG",
    author:   "Alejandro Andino",
    excerpt:  "Los sistemas RAG (Retrieval-Augmented Generation) permiten que los LLMs respondan con información actualizada. Aquí una guía visual para entenderlos.",
    date:     "25 Jun 2025",
    category: "AI/ML",
    href:     "/blog/embeddings-rag",
    imageUrl: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    readTime: 10,
    content: `
      <p>Los LLMs como GPT-4 o Claude tienen un límite fundamental: su conocimiento se congela en la fecha de entrenamiento. RAG (Retrieval-Augmented Generation) resuelve esto conectando el modelo a una base de conocimiento actualizable en tiempo real.</p>

      <h2>¿Qué son los embeddings?</h2>
      <p>Un embedding es la representación numérica del significado de un texto. Transforma palabras, frases o documentos enteros en vectores de cientos de dimensiones. Textos semánticamente similares producen vectores cercanos, independientemente de que usen las mismas palabras exactas.</p>

      <h2>Cómo funciona RAG paso a paso</h2>
      <p><strong>Fase de indexación:</strong> Divides tus documentos en fragmentos, generas un embedding por cada uno y los guardas en una base de datos vectorial como Pinecone, Weaviate o pgvector.</p>
      <p><strong>Fase de consulta:</strong> Cuando el usuario pregunta, generas el embedding de la pregunta, buscas los fragmentos más similares y los incluyes como contexto en el prompt al LLM.</p>

      <h2>Implementación mínima con LangChain</h2>
      <pre><code>from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_community.vectorstores import FAISS
from langchain.chains import RetrievalQA

embeddings = OpenAIEmbeddings()
vectorstore = FAISS.from_texts(mis_documentos, embeddings)

llm = ChatOpenAI(model="gpt-4o-mini")
qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    retriever=vectorstore.as_retriever(search_kwargs={"k": 3}),
)
respuesta = qa_chain.invoke("¿Cuál es nuestra política de devoluciones?")</code></pre>

      <h2>Chunking: el arte de dividir documentos</h2>
      <p>La calidad de un sistema RAG depende de cómo divides tus documentos. Fragmentos demasiado pequeños pierden contexto; demasiado grandes reducen la precisión de la búsqueda.</p>

      <h2>Conclusión</h2>
      <p>RAG es hoy la arquitectura dominante para aplicaciones de IA que necesitan conocimiento actualizado. Entender embeddings es la base para construir sistemas RAG robustos.</p>
    `,
  },

  // ── OPINION ───────────────────────────────────────────────────
  {
    title:    "Opinión: ¿Está la IA sobrevaluada en el mundo creativo?",
    author:   "David Ponce",
    excerpt:  "Un ensayo crítico sobre las expectativas vs. la realidad del impacto de la IA generativa en las industrias creativas durante los últimos dos años.",
    date:     "30 Jun 2025",
    category: "Opinion",
    href:     "/blog/ia-mundo-creativo",
    imageUrl: "/images/limites_ia.jpg",
    readTime: 6,
    content: `
      <p>Hace dos años, cuando Midjourney y DALL-E 2 irrumpieron en el mundo del diseño, muchos proclamaron el fin de los artistas. Hoy, con la perspectiva del tiempo, podemos hacer un balance más honesto.</p>

      <h2>Lo que sí cambió</h2>
      <p>La IA ha democratizado la creación de imágenes de referencia, ha acelerado la producción de variaciones de diseño, y ha reducido drásticamente el costo de la prototipación visual. Para pequeñas empresas sin presupuesto para diseñadores, esto ha sido genuinamente transformador.</p>

      <h2>Lo que se sobreestimó</h2>
      <p>La capacidad de los modelos para entender contexto cultural profundo sigue siendo limitada. La IA genera lo plausible, lo promedio estadístico; el trabajo creativo que mueve a las personas vive en los bordes, en lo inesperado.</p>
      <p>La "muerte del artista" no llegó. Lo que llegó fue una reestructuración del mercado: más demanda de dirección artística de alto nivel, menos de producción de activos genéricos.</p>

      <h2>El problema de la homogeneización</h2>
      <p>Cuando millones de personas usan los mismos modelos con prompts similares, los resultados convergen. El "estilo de IA" —esa hiperrealidad ligeramente uncanny, esos gradientes perfectos— ya es reconocible para cualquier ojo entrenado.</p>

      <h2>Conclusión</h2>
      <p>La IA en el mundo creativo es una herramienta poderosa con limitaciones reales. El futuro interesante no es IA vs. humanos; es lo que los humanos creativos hacen con IA que solos no podrían.</p>
    `,
  },

];