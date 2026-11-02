import { useTranslations } from "next-intl";
import { Button } from "../ui/button";
import { FormField } from "../ui/form-field";
import { ShippingAddress } from "@/lib/commerce/shipping-schema";

function ShippingReview({
  shippingAddress,
  setIsReviewing,
}: {
  shippingAddress: ShippingAddress;
  setIsReviewing: (value: boolean) => void;
}) {
  const t = useTranslations("commerce.checkoutForm");

  return (
    <div className="space-y-6">
      <dl className="space-y-5">
        <FormField id="review-fullName" label={t("fullName")}>
          <dd className="text-base text-primary">{shippingAddress.fullName}</dd>
        </FormField>
        <FormField id="review-email" label={t("email")}>
          <dd className="text-base text-primary">{shippingAddress.email}</dd>
        </FormField>
        <FormField id="review-phone" label={t("phone")}>
          <dd className="text-base text-primary">{shippingAddress.phone}</dd>
        </FormField>
        <FormField id="review-address" label={t("address")}>
          <dd className="text-base text-primary">{shippingAddress.address}</dd>
        </FormField>
        <FormField id="review-city" label={t("city")}>
          <dd className="text-base text-primary">{shippingAddress.city}</dd>
        </FormField>
        {shippingAddress.postalCode ? (
          <FormField id="review-postalCode" label={t("postalCode")}>
            <dd className="text-base text-primary">
              {shippingAddress.postalCode}
            </dd>
          </FormField>
        ) : null}
      </dl>
      <Button
        type="button"
        variant="outline"
        onClick={() => setIsReviewing(false)}
      >
        {t("backToShipping")}
      </Button>
    </div>
  );
}

export default ShippingReview;
