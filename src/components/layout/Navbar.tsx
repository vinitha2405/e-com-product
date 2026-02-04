import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X, ChevronDown, MapPin, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';

const Navbar: React.FC = () => {
  const { user, signOut, isAdmin } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Main navbar */}
      <nav className="nav-header">
        <div className="container flex items-center gap-4 py-3">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-primary">
              Shop<span className="text-secondary-foreground">Zone</span>
            </h1>
          </Link>

          {/* Deliver to */}
          <div className="hidden lg:flex items-center gap-1 text-secondary-foreground cursor-pointer hover:text-primary transition-colors">
            <MapPin className="w-5 h-5" />
            <div className="text-xs">
              <p className="text-muted-foreground">Deliver to</p>
              <p className="font-semibold">India</p>
            </div>
          </div>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 hidden md:flex">
            <div className="flex w-full max-w-2xl mx-auto">
              <Input
                type="search"
                placeholder="Search products, brands and more..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="rounded-l-lg rounded-r-none border-r-0 bg-card h-11 focus-visible:ring-primary"
              />
              <Button 
                type="submit" 
                className="rounded-l-none rounded-r-lg h-11 px-6 bg-primary hover:bg-primary/90"
              >
                <Search className="w-5 h-5" />
              </Button>
            </div>
          </form>

          {/* Right section */}
          <div className="flex items-center gap-2">
            {/* Account dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-secondary-foreground hover:text-primary hidden sm:flex gap-1">
                  <User className="w-5 h-5" />
                  <div className="text-left text-xs">
                    <p className="text-muted-foreground">Hello, {user ? 'User' : 'Sign in'}</p>
                    <p className="font-semibold flex items-center gap-1">
                      Account <ChevronDown className="w-3 h-3" />
                    </p>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {user ? (
                  <>
                    <DropdownMenuItem onClick={() => navigate('/dashboard')}>
                      <User className="w-4 h-4 mr-2" />
                      My Account
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/orders')}>
                      <Package className="w-4 h-4 mr-2" />
                      My Orders
                    </DropdownMenuItem>
                    {isAdmin && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => navigate('/admin')}>
                          Admin Dashboard
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut}>
                      Sign Out
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuItem onClick={() => navigate('/auth')}>
                      Sign In
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/auth?mode=signup')}>
                      Create Account
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Orders link */}
            <Link to="/orders" className="hidden sm:flex flex-col text-secondary-foreground hover:text-primary transition-colors text-xs">
              <span className="text-muted-foreground">Returns</span>
              <span className="font-semibold">& Orders</span>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative flex items-center text-secondary-foreground hover:text-primary transition-colors">
              <ShoppingCart className="w-8 h-8" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
              <span className="hidden sm:block font-semibold ml-1">Cart</span>
            </Link>

            {/* Mobile menu button */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden text-secondary-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile search */}
        <form onSubmit={handleSearch} className="md:hidden px-4 pb-3">
          <div className="flex">
            <Input
              type="search"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-l-lg rounded-r-none border-r-0 bg-card"
            />
            <Button type="submit" className="rounded-l-none rounded-r-lg px-4 bg-primary">
              <Search className="w-5 h-5" />
            </Button>
          </div>
        </form>
      </nav>

      {/* Categories bar */}
      <div className="bg-secondary/90 border-t border-secondary">
        <div className="container">
          <div className="flex items-center gap-6 py-2 overflow-x-auto text-sm">
            <Link to="/products" className="text-secondary-foreground hover:text-primary whitespace-nowrap transition-colors font-medium">
              All Products
            </Link>
            <Link to="/products?category=electronics" className="text-secondary-foreground hover:text-primary whitespace-nowrap transition-colors">
              Electronics
            </Link>
            <Link to="/products?category=fashion" className="text-secondary-foreground hover:text-primary whitespace-nowrap transition-colors">
              Fashion
            </Link>
            <Link to="/products?category=home" className="text-secondary-foreground hover:text-primary whitespace-nowrap transition-colors">
              Home & Kitchen
            </Link>
            <Link to="/products?category=sports" className="text-secondary-foreground hover:text-primary whitespace-nowrap transition-colors">
              Sports
            </Link>
            <Link to="/deals" className="text-destructive hover:text-destructive/80 whitespace-nowrap transition-colors font-semibold">
              Today's Deals
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-t animate-fade-in">
          <div className="container py-4 space-y-4">
            {user ? (
              <>
                <Link to="/dashboard" className="block py-2 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                  My Account
                </Link>
                <Link to="/orders" className="block py-2 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                  My Orders
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="block py-2 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                    Admin Dashboard
                  </Link>
                )}
                <button onClick={handleSignOut} className="block py-2 text-destructive">
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/auth" className="block py-2 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                  Sign In
                </Link>
                <Link to="/auth?mode=signup" className="block py-2 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
