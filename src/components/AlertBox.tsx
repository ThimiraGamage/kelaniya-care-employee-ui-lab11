import type { ReactNode } from 'react'

interface AlertBoxProps {
  children: ReactNode
  type?: 'success' | 'warning' | 'danger' | 'info'
  onClose?: () => void
}

function AlertBox({ children, type = 'warning', onClose }: AlertBoxProps) {
  return (
    <div className={`alert alert-${type} alert-dismissible fade show`} role="alert">
      {children}
      <button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
    </div>
  )
}

export default AlertBox
