'use client';

import { MouseEventHandler } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Expand, ShoppingCart } from 'lucide-react';

import { Product } from '@/types';
import IconButton from './icon-button';
import Currency from './currency';
import { usePreviewModal } from '@/hooks/use-preview-modal';
import useCart from '@/hooks/use-cart';

interface ProductCardProps {
  data: Product;
}

const ProductCard = ({ data }: ProductCardProps) => {
  const router = useRouter();
  const previewModal = usePreviewModal();
  const cart = useCart();

  const handleClick = () => {
    router.push(`/product/${data.id}`);
  };

  const onPreview: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.stopPropagation();
    previewModal.open(data);
  };

  const onAddToCart: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.stopPropagation();
    cart.addItem(data);
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white group cursor-pointer rounded-xl border p-3 space-y-4"
    >
      {/* Image and actions */}
      <div className="aspect-square rounded-xl bg-gray-100 relative">
        <Image
          src={data?.images[0].url}
          alt={data?.name}
          fill
          className="aspect-square object-cover rounded-md"
        />

        <div className="opacity-0 group-hover:opacity-100 transition-all duration-[400ms] translate-y-4 group-hover:translate-y-0 absolute w-full px-6 bottom-5">
          <div className="flex gap-x-6 justify-center">
            <IconButton
              onClick={onPreview}
              icon={<Expand size={18} className="text-gray-600" />}
            />
            <IconButton
              onClick={onAddToCart}
              icon={<ShoppingCart size={18} className="text-gray-600" />}
            />
          </div>
        </div>
      </div>

      {/* Product info */}
      <div className="flex flex-col gap-y-1">
        <p className="font-semibold text-lg">{data.name}</p>
        <p className="text-sm font-semibold text-gray-600 bg-slate-200/70 w-max px-2 py-[2px] rounded-lg">
          {data.category?.name}
        </p>
        <p className="text-sm font-light mt-0 md:mt-1 line-clamp-2">
          {data.description}
        </p>
      </div>
      <div className="flex items-center justify-between">
        <Currency value={data.price} />
      </div>
    </div>
  );
};

export default ProductCard;
