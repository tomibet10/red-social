import { useState } from 'react'

function Publicacion({ post, onEdit, onDelete }) {
    const [likes, setLikes] = useState(50)
    const [editing, setEditing] = useState(false)
    const [draft, setDraft] = useState({ title: post.title, body: post.body })

    const handleEdit = () => {
      setDraft({ title: post.title, body: post.body })
      setEditing(true)
    }

    const handleSave = (event) => {
      event.preventDefault()
      onEdit(post.clientKey, draft)
      setEditing(false)
    }

  return (
     <article className='bg-white rounded-xl shadow-sm border border-gray-200 p-5 relative'>

        <div className='absolute top-4 right-4 flex gap-2'>
          {!editing && (
            <button
              type='button'
              aria-label='Editar publicación'
              title='Editar publicación'
              className='text-gray-500 hover:text-indigo-600 p-1'
              onClick={handleEdit}
            >
              <svg aria-hidden='true' xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                <path d='M12 20h9' />
                <path d='M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z' />
              </svg>
            </button>
          )}
          <button
            type='button'
            aria-label='Borrar publicación'
            title='Borrar publicación'
            className='text-gray-500 hover:text-red-600 p-1'
            onClick={() => onDelete(post.clientKey)}
          >
            <svg aria-hidden='true' xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
              <path d='M3 6h18' />
              <path d='M8 6V4h8v2' />
              <path d='m19 6-1 14H6L5 6' />
              <path d='M10 11v6' />
              <path d='M14 11v6' />
            </svg>
          </button>
        </div>

        {/* Encabezado */}
        <div className='mb-4 pr-16'>
          <div className='flex items-center gap-3 mb-4'>

            <div className='w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font bold'>
               RC
            </div>

            <div >
                <h2 className='font-semibold text-gray-700'>
                Rolling Code Alumnos
                </h2>

                <small className='text-sm text-gray-400'> Hace 2 horas</small>
            </div>
          </div>

            {/* Contenido */}
            {editing ? (
              <form className='mb-5 space-y-3' onSubmit={handleSave}>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-1'>
                    Título
                  </label>
                  <input
                    type='text'
                    required
                    className='w-full border border-gray-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500'
                    value={draft.title}
                    onChange={(event) => setDraft({ ...draft, title: event.target.value })}
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-1'>
                    Contenido
                  </label>
                  <textarea
                    required
                    rows='3'
                    className='w-full border border-gray-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500'
                    value={draft.body}
                    onChange={(event) => setDraft({ ...draft, body: event.target.value })}
                  />
                </div>
                <div className='flex gap-2'>
                  <button
                    type='submit'
                    className='bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg'
                  >
                    Guardar
                  </button>
                  <button
                    type='button'
                    className='bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-4 py-2 rounded-lg'
                    onClick={() => setEditing(false)}
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            ) : (
              <div className='mb-5'>
                <h3 className='text-gray-600 text-lg font-bold mb-2'>{post.title}</h3>
                <p className='text-gray-600 text-sm leading-relaxed'>
                  {post.body}
                </p>
              </div>
            )}

            {/* INTERACCIONES */}
            <div className='flex items-center justify-between border-t border-gray-500 pt-4'>

                <span className='text-sm text-gray-500'>
                    {likes} Me gusta
                </span>

                <button
                    className='bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium'
                    onClick={() => setLikes(likes + 1)}
                >
                    💖 Me gusta
                </button>

            </div>

        </div>

    </article>
  )
}

export default Publicacion