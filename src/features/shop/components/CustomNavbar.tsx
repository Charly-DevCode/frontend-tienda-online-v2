import { useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { useAuthStore } from '@/features/auth/store/auth.store';
import { useCartStore } from '@/features/shop/store/cartStore';

import { CustomLogo } from '@/shared/components/CustomLogo';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faRightToBracket,
  faUserPlus,
  faCircleUser,
  faUserGear,
  faMagnifyingGlass,
  faCartShopping,
  faXmark
} from '@fortawesome/free-solid-svg-icons';

import '@/features/shop/styles/components/custom-navbar.css';

export const CustomNavbar = () => {
  const [, setSearchParams] = useSearchParams();

  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const cartCounter = useCartStore((s) => s.getTotalItems());

  const inputRef = useRef<HTMLInputElement>(null);

  const navigate = useNavigate();

  const handleSubmit = () => {
    const query = inputRef.current?.value;
    handleSearch(query);
  }

  const handleKeyPress = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === 'Enter') {
      event.preventDefault();

      handleSearch(inputRef.current?.value);
    }
  }

  const handleSearch = (query: string | undefined) => {
    const trimmed = query?.trim() ?? '';

    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);

      if (!trimmed || trimmed === 'none' || trimmed.length < 2) {
        newParams.delete('query');
      } else {
        // Como ya filtramos el undefined, TypeScript sabe que 'title' es un string puro
        newParams.set('query', trimmed);
      }
      return newParams;
    })
  }

  return (
    <nav className='navbar' aria-label='Navegación principal'>
      <div className='navbar__container'>
        <CustomLogo />
        <div className='navbar__search' role='search'>
          <input
            type='search'
            placeholder='Buscar tecnología, herramientas...'
            aria-label='Buscar productos'
            className='navbar__search-input'
            ref={inputRef}
            onKeyDown={handleKeyPress}
          />
          <button
            type='button'
            aria-label='Buscar'
            className='navbar__search-btn'
            onClick={handleSubmit}
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>
        </div>
        <div className='navbar__actions'>
          <button
            type='button'
            onClick={() => navigate('/cart')}
            className='navbar__icon-btn navbar__cart-btn'
            aria-label='Carrito de compras'
            data-tooltip='Carrito de compras'
          >
            <FontAwesomeIcon icon={faCartShopping} />
            <span className='navbar__cart-badge'>
              { cartCounter }
            </span>
          </button>
          {
            user ? (
              <>
                <button
                  type='button'
                  onClick={logout}
                  className='navbar__icon-btn'
                  aria-label='Cerrar sesión'
                  data-tooltip='Cerrar sesión'
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>

                {
                  user?.role === 'client' ? (
                    <button
                      type='button'
                      onClick={() => navigate('/account')}
                      className='navbar__icon-btn'
                      aria-label='Cuenta'
                      data-tooltip='Cuenta'
                    >
                      <FontAwesomeIcon icon={faCircleUser} />
                    </button>
                  ) : (
                    <button
                      type='button'
                      onClick={() => navigate('/admin')}
                      className='navbar__icon-btn'
                      aria-label='Admin'
                      data-tooltip='Admin'
                    >
                      <FontAwesomeIcon icon={faUserGear} />
                    </button>
                  )
                }
              </>
            ) : (
              <>
                <button
                  type='button'
                  onClick={() => navigate('/auth/register')}
                  className='navbar__icon-btn'
                  aria-label='Registrarse'
                  data-tooltip='Registrarse'
                >
                  <FontAwesomeIcon icon={faUserPlus} />
                </button>

                <button
                  type='button'
                  onClick={() => navigate('/auth/login')}
                  className='navbar__icon-btn'
                  aria-label='Ingresar'
                  data-tooltip='Ingresar'
                >
                  <FontAwesomeIcon icon={faRightToBracket} />
                </button>
              </>
            )
          }
        </div>
      </div>
    </nav>
  );
}