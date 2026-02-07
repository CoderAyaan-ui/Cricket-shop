import { redirect } from 'next/navigation'

export default function RedirectToProduct({ params }: any) {
  return redirect(`/product/${params.id}`)
}