import { useTranslations } from "next-intl";
import Link from "next/link"

function CheckoutBreadcrumb() {
    const commerceT = useTranslations("commerce");
  const navT = useTranslations("nav");

  return (
    <nav aria-label={commerceT("checkoutForm.breadcrumb")} className="text-sm leading-5.25">
        <ol className="flex flex-wrap items-center gap-3">
          <li>
            <Link
              href="/"
              className="text-black/50 transition-colors hover:text-black"
            >
              {navT("home")}
            </Link>
          </li>
          <li aria-hidden="true" className="text-black/30">
            /
          </li>
          <li>
            <Link
              href="/cart"
              className="text-black/50 transition-colors hover:text-black"
            >
              {commerceT("cart")}
            </Link>
          </li>
          <li aria-hidden="true" className="text-black/30">
            /
          </li>
          <li aria-current="page" className="text-black">
            {commerceT("checkout")}
          </li>
        </ol>
      </nav>
  )
}

export default CheckoutBreadcrumb