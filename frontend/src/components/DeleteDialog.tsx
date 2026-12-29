import { useEffect, useRef } from 'react'

type Props = {
  name: string
  onDelete: () => void
  onCancel: () => void
}

function DeleteDialog({ name, onDelete, onCancel }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    // onCancel handles the Escape key
    <dialog ref={ref} className="dialog" aria-labelledby="delete-title" onCancel={onCancel}>
      <h2 id="delete-title">Delete activity?</h2>
      <p>Are you sure you want to delete “{name}”?</p>
      <div className="form-buttons">
        <button type="button" className="cancel" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className="delete" onClick={onDelete}>
          Delete
        </button>
      </div>
    </dialog>
  )
}

export default DeleteDialog
