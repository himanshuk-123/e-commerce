import {
  Button,
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import React from "react";

function ProductViewModal({ open, setOpen, product, isAvailable }) {
  const {
    productName,
    image,
    description,
    quantity,
    price,
    discount,
    specialPrice,
  } = product || {};

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Dialog
        open={open}
        as="div"
        className="relative z-50 focus:outline-none"
        onClose={handleClose}
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity data-closed:opacity-0 data-enter:duration-300 data-leave:duration-200"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="w-full max-w-md rounded-xl bg-white p-6 duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0 shadow-xl"
            >
              {image && (
                <div className="flex justify-center aspect-3/2">
                  <img
                    src={image}
                    alt={productName}
                  />
                </div>
              )}
              <DialogTitle
                as="h3"
                className="text-lg font-medium text-gray-900"
              >
                {productName}
              </DialogTitle>
              <div className="mt-2">
                <p className="text-sm text-gray-500">{description}</p>
              </div>

              {/* Display Price */}
              <div className="mt-4">
                {specialPrice ? (
                  <div className="flex items-baseline gap-2">
                    <span className="text-gray-400 line-through text-md">
                      ${Number(price).toFixed(2)}
                    </span>
                    <span className="text-xl font-bold text-gray-800">
                      ${Number(specialPrice).toFixed(2)}
                    </span>
                  </div>
                ) : (
                  <span className="text-xl font-bold text-gray-800">
                    {price ? `$${Number(price).toFixed(2)}` : ""}
                  </span>
                )}
              </div>

              <div className="mt-4 flex justify-end">
                <Button
                  className="inline-flex items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm font-semibold text-white shadow-inner shadow-white/10 focus:outline-none hover:bg-gray-600"
                  onClick={handleClose}
                >
                  Got it, thanks!
                </Button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default ProductViewModal;
