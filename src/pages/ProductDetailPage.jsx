import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { books } from '../data';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) {
    return <div>Book not found</div>;
  }

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-slate-50 group/design-root overflow-x-hidden" style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}>
      <Header />
      <div className="px-4 sm:px-8 md:px-20 lg:px-40 flex flex-1 justify-center py-5">
        <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
          <div className="flex flex-wrap gap-2 p-4">
            <a className="text-[#4c739a] text-base font-medium leading-normal" href="#">Libros</a>
            <span className="text-[#4c739a] text-base font-medium leading-normal">/</span>
            <span className="text-[#0d141b] text-base font-medium leading-normal">{book.category}</span>
          </div>
          <div className="flex flex-col md:flex-row flex-wrap justify-between gap-3 p-4">
            <div className="flex min-w-72 flex-col gap-3">
              <p className="text-[#0d141b] tracking-light text-[32px] font-bold leading-tight">{book.title}</p>
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Por {book.author}</p>
            </div>
          </div>
          <div className="flex w-full grow bg-slate-50 @container p-4">
            <div className="w-full gap-1 overflow-hidden bg-slate-50 @[480px]:gap-2 aspect-[2/3] rounded-lg flex">
              <div
                className="w-full bg-center bg-no-repeat bg-cover aspect-auto rounded-none flex-1"
                style={{ backgroundImage: `url("${book.image}")` }}
              ></div>
            </div>
          </div>
          <p className="text-[#0d141b] text-base font-normal leading-normal pb-3 pt-1 px-4">{book.description}</p>
          <h3 className="text-[#0d141b] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Detalles del Producto</h3>
          <div className="p-4 grid grid-cols-1 md:grid-cols-[20%_1fr] gap-x-6">
            <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#cfdbe7] py-5">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">ISBN</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal">{book.details.isbn}</p>
            </div>
            <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#cfdbe7] py-5">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Editorial</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal">{book.details.publisher}</p>
            </div>
            <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#cfdbe7] py-5">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Fecha de Publicación</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal">{book.details.publicationDate}</p>
            </div>
            <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#cfdbe7] py-5">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Número de Páginas</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal">{book.details.pages}</p>
            </div>
            <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#cfdbe7] py-5">
              <p className="text-[#4c739a] text-sm font-normal leading-normal">Idioma</p>
              <p className="text-[#0d141b] text-sm font-normal leading-normal">{book.details.language}</p>
            </div>
          </div>
          <h3 className="text-[#0d141b] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Precio y Disponibilidad</h3>
          <p className="text-[#0d141b] text-base font-normal leading-normal pb-3 pt-1 px-4">Precio: ${book.price}</p>
          <p className="text-[#0d141b] text-base font-normal leading-normal pb-3 pt-1 px-4">Disponibilidad: En stock</p>
          <div className="flex px-4 py-3 justify-start">
            <button
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#1380ec] text-slate-50 text-base font-bold leading-normal tracking-[0.015em]"
              onClick={() => navigate('/cart')}
            >
              <span className="truncate">Añadir al Carrito</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
