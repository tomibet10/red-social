import { useState } from 'react';
import Publicacion from './Publicacion';
function Muro(){


  const [post, setPost] = useState([]);
  const userId = 1;
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const [publishing, setPublising] = useState(false);
  const [error, setError] = useState(null);

  const handleEditPost = (clientKey, updatedPost) => {
    setPost((currentPosts) =>
      currentPosts.map((currentPost) =>
        currentPost.clientKey === clientKey
          ? { ...currentPost, ...updatedPost }
          : currentPost
      )
    )
  }

  const handleDeletePost = (clientKey) => {
    setPost((currentPosts) =>
      currentPosts.filter((currentPost) => currentPost.clientKey !== clientKey)
    )
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    if(!title.trim() || !body.trim()){
      setError('completá el titulo y el contenido')
      return
    }

    try {

      setPublising(true);
      setError(null);

      const response = await fetch('https://jsonplaceholder.typicode.com/posts',

        {

          method: 'POST',

          headers:{
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({
            userId: +(userId),
            title,
            body
          })

        }

      )

      if(!response.ok){
        throw new Error("No se pudo crear la publicación")
      }

      const responsePost = await response.json();
      const newPost = { ...responsePost, clientKey: crypto.randomUUID() };

      setPost((currentPost) => [newPost, ...currentPost])
      console.log(newPost); 

      setTitle('');
      setBody('');

    } catch (error) {
      console.error(error)
      setError(error)
    } finally{
      setPublising(false)
    }


  }

return (
    <> 
<form className='bg-white rounded-xl shadow-sm border border-gray-50 p-5 mb-6'
onSubmit={handleSubmit}>

    <h3 className='font-bold text-gray-950 mb-4'>
        Crear una punlicacion😎</h3>
    
<div className='mb-3'>
    <label htmlFor='post-title' className="block text-sm font-medium text-gray-700 mb-1">Título</label>
    <input
     id='post-title'
     type='text'
     placeholder='Título de la publicación'
     className='w-full border-white rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500'
     value={title}
     onChange={(e) => setTitle(e.target.value)}
     />
</div>

<div className='mb-3'>
    <label className="block text-sm font-medium text-gray-700 mb-1">Contenido</label>
     <textarea type="text"
     placeholder='Que estas pensando?'
     rows="3"
     className='w-full border-white rounded-lg p-2 focus:outline-name focus:ring-2 focus:ring-indigo-500'
     value={body}
     onChange={(e)=>setBody(e.target.value)}
     />
</div>
{
    error && (
<p className='text-red-600 text-sm mb-3'>
    {error}
</p>
    )
}

<button 
type='submit'
disabled={publishing}
className='bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-medium px-5 py-2 rounded-lg'
>
{publishing ? 'Publicando...' : 'Publicar'}
</button>


</form>

<div className='space-y-4'>
{post.map((p) =>(
    <Publicacion
    post={p}
    key={p.clientKey}
    onEdit={handleEditPost}
    onDelete={handleDeletePost}
    />
))

}

</div>


    </>
)

}
export default Muro
 