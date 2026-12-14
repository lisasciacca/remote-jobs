function StatusMessage({ children, isError = false }) {
  return (
    <p role={isError ? 'alert' : 'status'} className={`py-6 text-center ${isError ? 'text-danger' : 'text-muted'}`}>
      {children}
    </p>
  )
}

export default StatusMessage
