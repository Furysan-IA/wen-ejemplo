import React from 'react';
import Header from '../components/Header';

const OrderConfirmationPage = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-slate-50 group/design-root overflow-x-hidden" style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}>
      <Header />
      <div className="px-4 sm:px-8 md:px-20 lg:px-40 flex flex-1 justify-center py-5">
        <div className="layout-content-container flex flex-col w-full md:w-[512px] max-w-[512px] py-5 max-w-[960px] flex-1">
          <div className="flex flex-wrap justify-between gap-3 p-4">
            <p className="text-[#0d141b] tracking-light text-[32px] font-bold leading-tight min-w-72">Pedido Confirmado</p>
          </div>
          <p className="text-[#0d141b] text-base font-normal leading-normal pb-3 pt-1 px-4">
            Tu pedido ha sido confirmado y está siendo procesado. Recibirás una notificación cuando esté listo para ser recogido en la tienda.
          </p>
          <h3 className="text-[#0d141b] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Detalles del Pedido</h3>
          <div className="p-4 grid grid-cols-[20%_1fr] gap-x-6">
            <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#cfdbe7] py-5">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Número de Pedido</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal">#123456789</p>
            </div>
            <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#cfdbe7] py-5">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Fecha del Pedido</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal">15 de Julio de 2024</p>
            </div>
            <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#cfdbe7] py-5">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Total</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal">$45.97</p>
            </div>
          </div>
          <h3 className="text-[#0d141b] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Recogida en Tienda</h3>
          <div className="p-4 grid grid-cols-[20%_1fr] gap-x-6">
            <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#cfdbe7] py-5">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Tienda</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal">BookHaven - Centro</p>
            </div>
            <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#cfdbe7] py-5">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Dirección</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal">Av. Principal 123, Ciudad, Estado</p>
            </div>
            <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#cfdbe7] py-5">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Horario de Recogida</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal">Lunes a Sábado: 9 AM - 8 PM</p>
            </div>
          </div>
          <div className="flex px-4 py-3 justify-center">
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#1380ec] text-slate-50 text-sm font-bold leading-normal tracking-[0.015em]">
              <span className="truncate">Ver Detalles del Pedido</span>
            </button>
          </div>
          <p className="text-[#4c739a] text-sm font-normal leading-normal pb-3 pt-1 px-4 text-center">Gracias por tu compra en BookHaven. ¡Esperamos verte pronto!</p>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
