import * as React from "react"
import { cn } from "@/lib/utils"

const Image = React.forwardRef(({ src, alt, className, ...props }, ref) => {
  const [imgSrc, setImgSrc] = React.useState(src)
  const [error, setError] = React.useState(false)

  React.useEffect(() => {
    setImgSrc(src)
    setError(false)
  }, [src])

  if (!imgSrc) {
    return (
      <span
        className={cn("inline-flex items-center justify-center bg-slate-100 text-slate-400", className)}
        style={props.style}
      >
        No image
      </span>
    )
  }

  return (
    <img
      ref={ref}
      src={error ? undefined : imgSrc}
      alt={alt || ""}
      className={cn("object-cover", className)}
      onError={() => setError(true)}
      loading="lazy"
      {...props}
    />
  )
})
Image.displayName = "Image"

export { Image }
