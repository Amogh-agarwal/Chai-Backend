export function Loading(){return <div className="grid place-items-center py-20"><div className="spinner"/></div>}
export function ErrorMessage({message}){return <div className="panel p-5 text-red-300">{message || "Something went wrong."}</div>}
export function Empty({children="Nothing here yet."}){return <div className="panel p-10 text-center muted">{children}</div>}