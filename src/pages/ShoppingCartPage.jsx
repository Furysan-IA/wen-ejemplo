import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { cart } from '../data';

const ShoppingCartPage = () => {
  const navigate = useNavigate();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const taxes = subtotal * 0.08; // 8% tax
  const total = subtotal + taxes;

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-slate-50 group/design-root overflow-x-hidden" style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}>
      <Header />
      <div className="px-4 sm:px-8 md:px-20 lg:px-40 flex flex-1 justify-center py-5">
        <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
          <div className="flex flex-wrap justify-between gap-3 p-4">
            <p className="text-[#0d141b] tracking-light text-[32px] font-bold leading-tight min-w-72">Carrito de Compras</p>
          </div>
          <div className="px-4 py-3 @container">
            <div className="flex overflow-hidden rounded-lg border border-[#cfdbe7] bg-slate-50">
              <table className="flex-1">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="px-4 py-3 text-left text-[#0d141b] w-[400px] text-sm font-medium leading-normal">Producto</th>
                    <th className="hidden sm:table-cell px-4 py-3 text-left text-[#0d141b] w-[400px] text-sm font-medium leading-normal">Precio</th>
                    <th className="hidden md:table-cell px-4 py-3 text-left text-[#0d141b] w-60 text-[#4c739a] text-sm font-medium leading-normal">Cantidad</th>
                    <th className="px-4 py-3 text-left text-[#0d141b] w-[400px] text-sm font-medium leading-normal">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id} className="border-t border-t-[#cfdbe7]">
                      <td className="h-[72px] px-4 py-2 w-[400px] text-[#0d141b] text-sm font-normal leading-normal">{item.title}</td>
                      <td className="hidden sm:table-cell h-[72px] px-4 py-2 w-[400px] text-[#4c739a] text-sm font-normal leading-normal">${item.price.toFixed(2)}</td>
                      <td className="hidden md:table-cell h-[72px] px-4 py-2 w-60 text-[#4c739a] text-sm font-bold leading-normal tracking-[0.015em]">{item.quantity}</td>
                      <td className="h-[72px] px-4 py-2 w-[400px] text-[#4c739a] text-sm font-normal leading-normal">${(item.price * item.quantity).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <h3 className="text-[#0d141b] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Resumen del Pedido</h3>
          <div className="p-4">
            <div className="flex justify-between gap-x-6 py-2">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Subtotal</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal text-right">${subtotal.toFixed(2)}</p>
            </div>
            <div className="flex justify-between gap-x-6 py-2">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Envío</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal text-right">Gratis</p>
            </div>
            <div className="flex justify-between gap-x-6 py-2">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Impuestos</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal text-right">${taxes.toFixed(2)}</p>
            </div>
            <div className="flex justify-between gap-x-6 py-2">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Total</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal text-right">${total.toFixed(2)}</p>
            </div>
          </div>
          <div className="flex px-4 py-3 justify-end">
            <button
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#1380ec] text-slate-50 text-base font-bold leading-normal tracking-[0.015em]"
              onClick={() => navigate('/confirmation')}
            >
              <span className="truncate">Proceder al Pago/Retiro</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCartPage;
