import React from 'react';
import { motion } from 'framer-motion';
import { Star, Plus, ArrowUpRight } from 'lucide-react';
import { Product } from '../../data/products';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({
  product,
  index = 0
}: ProductCardProps) {

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 25
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        margin: '-50px'
      }}
      transition={{
        duration: .5,
        delay: index * .08
      }}
      whileHover={{
        y: -8,
        rotate: 1
      }}
      className="
      group
      relative
      bg-surface
      rounded-xl
      overflow-hidden
      border
      border-borderCream
      hover:border-primary/60
      hover:shadow-[0_15px_40px_rgba(0,0,0,0.12)]
      transition-all
      duration-700
      cursor-pointer
      h-[400px]
      flex
      flex-col
    "
    >

      {/* IMAGE SECTION */}

      <div
        className="
        relative
        h-[160px]
        overflow-hidden
        bg-gradient-to-br
        from-lightCream
        to-borderCream
        flex
        items-center
        justify-center
        
      "
      >

        <motion.img
          src={product.image}
          alt={product.name}
          whileHover={{
            scale: 1.1,
            rotate: 2
          }}
          transition={{
            duration: .7
          }}
          className="
          max-h-[200px]
          max-w-[90%]
          object-cover
          transition-all
          duration-700
        "
        />

        {/* Shimmer */}

        <div
          className="
          absolute
          top-0
          -left-full
          h-full
          w-[40%]
          bg-gradient-to-r
          from-transparent
          via-white/30
          to-transparent
          skew-x-12
          group-hover:left-[140%]
          transition-all
          duration-[1200ms]
        "
        />

        {/* Overlay */}

        <div
          className="
          absolute
          inset-0
          bg-gradient-to-t
          from-primary/70
          via-primary/20
          to-transparent
          translate-y-full
          group-hover:translate-y-0
          transition-transform
          duration-700
        "
        />

        {/* Best Seller */}

        {product.isBestSeller && (

          <motion.div
            initial={{
              opacity:0,
              scale:.8
            }}
            whileInView={{
              opacity:1,
              scale:1
            }}
            className="
            absolute
            top-3
            left-3
            z-10
            flex
            items-center
            gap-1
            bg-white
            px-2
            py-1
            rounded-full
            shadow-lg
          "
          >

            <motion.span
              animate={{
                scale:[1,1.4,1]
              }}
              transition={{
                repeat:Infinity,
                duration:1.5
              }}
              className="
              w-2
              h-2
              rounded-full
              bg-primary
            "
            />

            <span
              className="
              text-[9px]
              font-bold
              uppercase
              text-primary
            "
            >
              Best Seller
            </span>

          </motion.div>

        )}

        {/* Add Icon */}

        <motion.button
          whileHover={{
            rotate:180,
            scale:1.1
          }}
          className="
          absolute
          top-3
          right-3
          z-10
          w-8
          h-8
          rounded-full
          bg-primary
          text-white
          flex
          items-center
          justify-center
          shadow-lg
          opacity-0
          scale-0
          group-hover:opacity-100
          group-hover:scale-100
          transition-all
          duration-500
        "
        >

          <Plus
            className="w-4 h-4"
            strokeWidth={2.5}
          />

        </motion.button>

        {/* View */}

        <div
          className="
          absolute
          bottom-3
          left-3
          z-10
          opacity-0
          translate-y-4
          group-hover:opacity-100
          group-hover:translate-y-0
          transition-all
          duration-500
        "
        >

          <Link
            to="/products"
            className="
            flex
            items-center
            gap-1
            text-[10px]
            uppercase
            text-white
            tracking-wider
          "
          >

            View

            <ArrowUpRight
              className="w-3 h-3"
            />

          </Link>

        </div>

      </div>


      {/* CONTENT */}

      <div
        className="
        p-3
        flex
        flex-col
        flex-1
      "
      >

        {/* Category */}

        <span
          className="
          inline-block
          text-[9px]
          font-bold
          uppercase
          bg-primary/10
          text-primary
          px-2
          py-1
          rounded-full
          w-fit
        "
        >
          {product.category}
        </span>


        {/* Product Title */}

        <motion.h3
          whileHover={{
            x:4
          }}
          className="
          mt-2
          font-serif
          font-semibold
          text-[16px]
          text-charcoal
          line-clamp-1
        "
        >
          {product.name}
        </motion.h3>


        {/* Description */}

        <p
          className="
          mt-2
          text-[11px]
          text-charcoal/60
          leading-relaxed
          line-clamp-2
          h-[35px]
        "
        >
          {product.description}
        </p>


        {/* Push bottom items down */}

        <div className="mt-auto">

          <div
            className="
            flex
            items-center
            justify-between
            pt-3
            border-t
            border-borderCream
          "
          >

            {/* Rating */}

            <div className="flex items-center gap-1">

              <div className="flex gap-[2px]">

                {[...Array(5)].map((_,i)=>(

                  <Star
                    key={i}
                    className={`w-3 h-3
                    ${
                      i < Math.floor(product.rating)
                      ? 'fill-secondary text-secondary'
                      : 'text-gray-300'
                    }
                  `}
                  />

                ))}

              </div>

              <span className="text-[11px]">
                {product.rating}
              </span>

            </div>


            {/* Price */}

            <motion.div
              whileHover={{
                scale:1.1
              }}
              className="
              font-bold
              text-[18px]
              text-primary
            "
            >
              ₹{product.price}
            </motion.div>

          </div>


          {/* Button */}

          <motion.button
            whileHover={{
              scale:1.03
            }}
            whileTap={{
              scale:.95
            }}
            className="
            w-full
            mt-3
            py-2
            bg-gradient-to-r
            from-primary
            to-secondary
            text-white
            rounded-lg
            font-semibold
            text-xs
            hover:shadow-xl
            transition-all
            duration-300
          "
          >
            Add to Cart
          </motion.button>

        </div>

      </div>

    </motion.div>
  );
}