"use client";

import type React from "react";

import { CheckoutFormValues } from "@/app/(store)/checkout/page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/lib/cart-context";
import { PaymentMethodOption } from "@/lib/woocommerce-checkout";
import { useState } from "react";

export type ShippingOption = {
  id: string;
  label: string;
  description?: string;
  price: number;
  estimatedDays?: string;
};

interface CheckoutFormProps {
  shippingOptions: ShippingOption[];
  selectedShippingOption: string;
  onShippingOptionChange: (optionId: string) => void;
  onSubmit: (values: CheckoutFormValues) => Promise<void>;
  isSubmitting: boolean;
  submitError: string | null;

  paymentMethods: PaymentMethodOption[];
  selectedPaymentMethod: string;
  onPaymentMethodChange: (methodId: string) => void;
}

export function CheckoutForm({
  shippingOptions,
  selectedShippingOption,
  onShippingOptionChange,
  onSubmit,
  isSubmitting,
  submitError,
  paymentMethods,
  selectedPaymentMethod,
  onPaymentMethodChange,
}: Readonly<CheckoutFormProps>) {
  const { items } = useCart();

  const [formData, setFormData] = useState<CheckoutFormValues>({
    email: "",
    phone: "",
    firstName: "",
    lastName: "",
    street: "",
    exteriorNumber: "",
    interiorNumber: "",
    neighborhood: "",
    city: "",
    state: "",
    postalCode: "",
    shippingOptionId: selectedShippingOption,
    paymentMethod: "cod", // por ejemplo, o el que recibas como default
    notes: "",
  });

  const [errors, setErrors] = useState<Partial<CheckoutFormValues>>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name as keyof CheckoutFormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<CheckoutFormValues> = {};

    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email inválido";
    }
    if (!formData.phone) {
      newErrors.phone = "Teléfono requerido";
    }
    if (!formData.firstName) {
      newErrors.firstName = "Nombre requerido";
    }
    if (!formData.lastName) {
      newErrors.lastName = "Apellido requerido";
    }
    if (!formData.street) {
      newErrors.street = "Calle requerida";
    }
    if (!formData.exteriorNumber) {
      newErrors.exteriorNumber = "Número exterior requerido";
    }
    if (!formData.neighborhood) {
      newErrors.neighborhood = "Colonia requerida";
    }
    if (!formData.city) {
      newErrors.city = "Ciudad requerida";
    }
    if (!formData.state) {
      newErrors.state = "Estado requerido";
    }
    if (!formData.postalCode) {
      newErrors.postalCode = "Código postal requerido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const submitData: CheckoutFormValues = {
      ...formData,
      shippingOptionId: selectedShippingOption,
    };

    await onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle>Información de contacto</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="correo@ejemplo.com"
              value={formData.email}
              onChange={handleInputChange}
              className={errors.email ? "border-destructive" : ""}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-destructive">{errors.email}</p>
            )}
          </div>

          <div>
            <Label htmlFor="phone">Teléfono</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+52 1234567890"
              value={formData.phone}
              onChange={handleInputChange}
              className={errors.phone ? "border-destructive" : ""}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-destructive">{errors.phone}</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Shipping Address */}
      <Card>
        <CardHeader>
          <CardTitle>Dirección de envío</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="firstName">Nombre</Label>
              <Input
                id="firstName"
                name="firstName"
                placeholder="Juan"
                value={formData.firstName}
                onChange={handleInputChange}
                className={errors.firstName ? "border-destructive" : ""}
              />
              {errors.firstName && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.firstName}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="lastName">Apellidos</Label>
              <Input
                id="lastName"
                name="lastName"
                placeholder="García"
                value={formData.lastName}
                onChange={handleInputChange}
                className={errors.lastName ? "border-destructive" : ""}
              />
              {errors.lastName && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.lastName}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="street">Calle</Label>
              <Input
                id="street"
                name="street"
                placeholder="Avenida Principal"
                value={formData.street}
                onChange={handleInputChange}
                className={errors.street ? "border-destructive" : ""}
              />
              {errors.street && (
                <p className="mt-1 text-xs text-destructive">{errors.street}</p>
              )}
            </div>

            <div>
              <Label htmlFor="exteriorNumber">Número exterior</Label>
              <Input
                id="exteriorNumber"
                name="exteriorNumber"
                placeholder="123"
                value={formData.exteriorNumber}
                onChange={handleInputChange}
                className={errors.exteriorNumber ? "border-destructive" : ""}
              />
              {errors.exteriorNumber && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.exteriorNumber}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="interiorNumber">Número interior (opcional)</Label>
              <Input
                id="interiorNumber"
                name="interiorNumber"
                placeholder="Apto 4B"
                value={formData.interiorNumber}
                onChange={handleInputChange}
              />
            </div>

            <div>
              <Label htmlFor="neighborhood">Colonia / Barrio</Label>
              <Input
                id="neighborhood"
                name="neighborhood"
                placeholder="Centro"
                value={formData.neighborhood}
                onChange={handleInputChange}
                className={errors.neighborhood ? "border-destructive" : ""}
              />
              {errors.neighborhood && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.neighborhood}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="city">Ciudad</Label>
              <Input
                id="city"
                name="city"
                placeholder="Ciudad de México"
                value={formData.city}
                onChange={handleInputChange}
                className={errors.city ? "border-destructive" : ""}
              />
              {errors.city && (
                <p className="mt-1 text-xs text-destructive">{errors.city}</p>
              )}
            </div>

            <div>
              <Label htmlFor="state">Estado</Label>
              <Input
                id="state"
                name="state"
                placeholder="CDMX"
                value={formData.state}
                onChange={handleInputChange}
                className={errors.state ? "border-destructive" : ""}
              />
              {errors.state && (
                <p className="mt-1 text-xs text-destructive">{errors.state}</p>
              )}
            </div>

            <div>
              <Label htmlFor="postalCode">Código postal</Label>
              <Input
                id="postalCode"
                name="postalCode"
                placeholder="06100"
                value={formData.postalCode}
                onChange={handleInputChange}
                className={errors.postalCode ? "border-destructive" : ""}
              />
              {errors.postalCode && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.postalCode}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shipping Options */}
      <Card>
        <CardHeader>
          <CardTitle>Método de envío</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <RadioGroup
            value={selectedShippingOption}
            onValueChange={onShippingOptionChange}
          >
            {shippingOptions.map((option) => (
              <div
                key={option.id}
                className="flex items-start space-x-3 p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <RadioGroupItem
                  value={option.id}
                  id={`shipping-${option.id}`}
                />
                <Label
                  htmlFor={`shipping-${option.id}`}
                  className="flex-1 cursor-pointer"
                >
                  <div className="font-medium text-foreground">
                    {option.label}
                  </div>
                  {option.description && (
                    <div
                      className="text-sm text-muted-foreground"
                      dangerouslySetInnerHTML={{ __html: option.description }}
                    ></div>
                  )}
                  <div className="text-sm font-semibold text-foreground mt-1">
                    $
                    {option.price.toLocaleString("es-MX", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}{" "}
                    MXN
                  </div>
                </Label>
              </div>
            ))}
          </RadioGroup>
          <p className="text-xs text-muted-foreground">
            Los tiempos de envío son estimados.
          </p>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Método de pago</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <RadioGroup
            value={selectedPaymentMethod}
            onValueChange={(value) => {
              onPaymentMethodChange(value);
              setFormData((prev) => ({
                ...prev,
                paymentMethod: value,
              }));
            }}
          >
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className="flex items-start space-x-3 p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <RadioGroupItem value={method.id} id={`payment-${method.id}`} />
                <Label
                  htmlFor={`payment-${method.id}`}
                  className="flex-1 cursor-pointer"
                >
                  <div className="font-medium text-foreground">
                    {method.label}
                  </div>
                  {method.description && (
                    <div className="text-sm text-muted-foreground mt-1">
                      {/* Woo devuelve HTML, si quieres mostrarlo como texto plano, haz sanitize */}
                      <span
                        dangerouslySetInnerHTML={{ __html: method.description }}
                      />
                    </div>
                  )}

                  {formData.paymentMethod === method.id &&
                    method.id.startsWith("stripe") && (
                      <div className="text-xs text-primary font-medium mt-2">
                        Al confirmar te redirigiremos al flujo de pago seguro.
                      </div>
                    )}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Order Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Notas del pedido (opcional)</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            name="notes"
            placeholder="Agregar instrucciones especiales para tu pedido..."
            value={formData.notes}
            onChange={handleInputChange}
            className="min-h-24"
          />
        </CardContent>
      </Card>

      {/* Error Message */}
      {submitError && (
        <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
          <p className="text-sm text-destructive">{submitError}</p>
        </div>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        size="lg"
        className="w-full cursor-pointer"
        disabled={isSubmitting || items.length === 0}
      >
        {isSubmitting ? "Procesando..." : "Confirmar pedido"}
      </Button>
    </form>
  );
}
