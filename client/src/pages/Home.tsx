import { useState } from 'react';
import { Menu, X, Phone, MapPin, Mail, ShoppingCart, ChevronRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * FAZCASA - Materiais de Construção
 * Design Philosophy: Industrial Moderno
 * - Paleta: Preto (#1a1a1a), Amarelo (#FFD700), Branco (#FFFFFF), Vermelho (#DC2626)
 * - Tipografia: Montserrat Bold para títulos, Roboto para corpo
 * - Layout: Grid assimétrico com diagonais cortadas
 * - Animações: Transições rápidas (150-200ms), feedback visual imediato
 */

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Cimento Portland 50kg',
    category: 'Cimentos',
    price: 'R$ 45,90',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-products-banner-EVmpqgTcHjtAK8NntBQjZN.webp',
    description: 'Cimento de alta resistência para obras'
  },
  {
    id: 2,
    name: 'Tijolos Cerâmicos',
    category: 'Tijolos',
    price: 'R$ 1,20',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-products-banner-EVmpqgTcHjtAK8NntBQjZN.webp',
    description: 'Tijolos de qualidade premium por unidade'
  },
  {
    id: 3,
    name: 'Areia Grossa 1m³',
    category: 'Agregados',
    price: 'R$ 85,00',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-products-banner-EVmpqgTcHjtAK8NntBQjZN.webp',
    description: 'Areia grossa para concreto e argamassa'
  },
  {
    id: 4,
    name: 'Tubos PVC 100mm',
    category: 'Tubulações',
    price: 'R$ 28,50',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-products-banner-EVmpqgTcHjtAK8NntBQjZN.webp',
    description: 'Tubos de PVC para hidráulica'
  },
  {
    id: 5,
    name: 'Madeira Pinus 2x4',
    category: 'Madeiras',
    price: 'R$ 15,00',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-products-banner-EVmpqgTcHjtAK8NntBQjZN.webp',
    description: 'Madeira de pinus tratada para construção'
  },
  {
    id: 6,
    name: 'Telhas Cerâmicas',
    category: 'Cobertura',
    price: 'R$ 3,80',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-products-banner-EVmpqgTcHjtAK8NntBQjZN.webp',
    description: 'Telhas cerâmicas por unidade'
  },
  {
    id: 7,
    name: 'Gesso em Pó 30kg',
    category: 'Acabamentos',
    price: 'R$ 32,00',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-products-banner-EVmpqgTcHjtAK8NntBQjZN.webp',
    description: 'Gesso de alta qualidade para acabamento'
  },
  {
    id: 8,
    name: 'Tinta Acrílica 18L',
    category: 'Tintas',
    price: 'R$ 120,00',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-products-banner-EVmpqgTcHjtAK8NntBQjZN.webp',
    description: 'Tinta acrílica premium para interiores'
  }
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', 'Cimentos', 'Tijolos', 'Agregados', 'Tubulações', 'Madeiras', 'Cobertura', 'Acabamentos', 'Tintas'];
  const filteredProducts = selectedCategory === 'Todos' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const scrollToSection = (section: string) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    const element = document.getElementById(section);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-black-primary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-muted z-50 shadow-industrial">
        <div className="container flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-yellow-accent flex items-center justify-center font-display font-bold text-black-primary">
              FC
            </div>
            <div className="hidden md:block">
              <h1 className="font-display font-bold text-lg">FAZCASA</h1>
              <p className="text-xs text-muted-foreground">Materiais de Construção</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="transition-industrial hover:text-yellow-accent font-medium">
              Apresentação
            </button>
            <button onClick={() => scrollToSection('products')} className="transition-industrial hover:text-yellow-accent font-medium">
              Compras
            </button>
            <button onClick={() => scrollToSection('gallery')} className="transition-industrial hover:text-yellow-accent font-medium">
              Galeria
            </button>
            <button onClick={() => scrollToSection('contact')} className="transition-industrial hover:text-yellow-accent font-medium">
              Contato
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-muted transition-industrial"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-muted bg-white">
            <div className="container py-4 flex flex-col gap-4">
              <button onClick={() => scrollToSection('home')} className="text-left py-2 hover:text-yellow-accent transition-industrial">
                Apresentação
              </button>
              <button onClick={() => scrollToSection('products')} className="text-left py-2 hover:text-yellow-accent transition-industrial">
                Compras
              </button>
              <button onClick={() => scrollToSection('gallery')} className="text-left py-2 hover:text-yellow-accent transition-industrial">
                Galeria
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-left py-2 hover:text-yellow-accent transition-industrial">
                Contato
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section - Apresentação */}
      <section id="home" className="pt-20 relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 min-h-[600px]">
          {/* Left Content */}
          <div className="bg-black-primary text-white flex flex-col justify-center p-8 md:p-12 lg:p-16">
            <div className="max-w-md">
              <div className="inline-block bg-yellow-accent text-black-primary px-4 py-2 font-display font-bold text-sm mb-6 hover-press transition-industrial">
                DESDE 2010
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
                FAZCASA
              </h1>
              <p className="text-xl font-display font-bold text-yellow-accent mb-4">
                Materiais de Construção LTDA.
              </p>
              <p className="text-base text-gray-300 mb-8 leading-relaxed">
                Há mais de uma década fornecendo materiais de construção de qualidade superior para profissionais e construtores em toda a região. Confiança, qualidade e excelência no atendimento.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => scrollToSection('products')}
                  className="bg-yellow-accent text-black-primary hover:bg-yellow-500 font-display font-bold transition-industrial hover-press"
                >
                  <ShoppingCart className="mr-2" size={20} />
                  Ver Produtos
                </Button>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  variant="outline"
                  className="border-yellow-accent text-yellow-accent hover:bg-yellow-accent hover:text-black-primary transition-industrial"
                >
                  Contato
                  <ChevronRight className="ml-2" size={20} />
                </Button>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div 
            className="hidden md:block bg-cover bg-center diagonal-cut"
            style={{
              backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-hero-construction-eXvAMB8UfapbRERQPxx94s.webp)',
              marginTop: '-5rem',
              paddingTop: '8rem'
            }}
          />
        </div>
      </section>

      {/* Products Section - Compras */}
      <section id="products" className="py-20 bg-white">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Nossos Produtos
            </h2>
            <div className="w-24 h-1 bg-yellow-accent mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl">
              Catálogo completo de materiais de construção com preços competitivos e qualidade garantida.
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-12 overflow-x-auto pb-4">
            <div className="flex gap-3 min-w-max">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-3 font-display font-bold transition-industrial whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-yellow-accent text-black-primary'
                      : 'bg-muted text-black-primary hover:bg-yellow-accent hover:text-black-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <div 
                key={product.id}
                className="bg-card border border-muted hover-press transition-industrial shadow-sm hover:shadow-industrial group"
              >
                <div className="relative overflow-hidden h-48 bg-muted">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-industrial"
                  />
                  <div className="absolute top-3 right-3 bg-yellow-accent text-black-primary px-3 py-1 font-display font-bold text-xs">
                    {product.category}
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-display font-bold text-lg mb-2 line-clamp-2">
                    {product.name}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-display font-bold text-yellow-accent">
                      {product.price}
                    </span>
                    <button className="bg-black-primary text-white p-2 hover:bg-yellow-accent hover:text-black-primary transition-industrial">
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-muted">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Galeria
            </h2>
            <div className="w-24 h-1 bg-yellow-accent mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl">
              Conheça nossa loja, produtos e equipe profissional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Canteiro de Obras',
                image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-hero-construction-eXvAMB8UfapbRERQPxx94s.webp'
              },
              {
                title: 'Ferramentas Profissionais',
                image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-tools-showcase-BqLEmpp9AF4U7DeHQXktBC.webp'
              },
              {
                title: 'Interior da Loja',
                image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-store-interior-P5BUkXJznVb4SaWiutEC9E.webp'
              },
              {
                title: 'Produtos em Destaque',
                image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-products-banner-EVmpqgTcHjtAK8NntBQjZN.webp'
              },
              {
                title: 'Equipe Profissional',
                image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-safety-focus-WJrHSQxMq3QMBaHF4q7rAc.webp'
              },
              {
                title: 'Qualidade Garantida',
                image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663423014739/FbcWyjkNSJsFQBctmwzZqs/fazcasa-products-banner-EVmpqgTcHjtAK8NntBQjZN.webp'
              }
            ].map((item, idx) => (
              <div 
                key={idx}
                className="group relative overflow-hidden h-64 cursor-pointer hover-press transition-industrial"
              >
                <img 
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-industrial"
                />
                <div className="absolute inset-0 bg-black-primary/60 opacity-0 group-hover:opacity-100 transition-industrial flex items-center justify-center">
                  <h3 className="text-white font-display font-bold text-xl text-center px-4">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-black-primary text-white">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">
              Entre em Contato
            </h2>
            <div className="w-24 h-1 bg-yellow-accent mb-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Location */}
            <div className="bg-card p-8 border border-muted hover-press transition-industrial">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-yellow-accent flex items-center justify-center">
                  <MapPin size={24} className="text-black-primary" />
                </div>
                <h3 className="font-display font-bold text-xl text-white">Localização</h3>
              </div>
              <p className="text-gray-300">
                Rua das Construções, 1500<br />
                Centro Comercial<br />
                São Paulo - SP, 01310-100<br />
                Brasil
              </p>
            </div>

            {/* Phone */}
            <div className="bg-card p-8 border border-muted hover-press transition-industrial">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-yellow-accent flex items-center justify-center">
                  <Phone size={24} className="text-black-primary" />
                </div>
                <h3 className="font-display font-bold text-xl text-white">Telefone</h3>
              </div>
              <p className="text-gray-300">
                <a href="tel:+551133334444" className="hover:text-yellow-accent transition-industrial">
                  (11) 3333-4444
                </a><br />
                <a href="tel:+551199998888" className="hover:text-yellow-accent transition-industrial">
                  (11) 9999-8888
                </a><br />
                Seg-Sex: 7h às 18h<br />
                Sábado: 8h às 13h
              </p>
            </div>

            {/* Email */}
            <div className="bg-card p-8 border border-muted hover-press transition-industrial">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-yellow-accent flex items-center justify-center">
                  <Mail size={24} className="text-black-primary" />
                </div>
                <h3 className="font-display font-bold text-xl text-white">Email</h3>
              </div>
              <p className="text-gray-300">
                <a href="mailto:contato@fazcasa.com.br" className="hover:text-yellow-accent transition-industrial">
                  contato@fazcasa.com.br
                </a><br />
                <a href="mailto:vendas@fazcasa.com.br" className="hover:text-yellow-accent transition-industrial">
                  vendas@fazcasa.com.br
                </a><br />
                Resposta em até 2h
              </p>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-muted h-96 flex items-center justify-center border border-muted-foreground">
            <div className="text-center">
              <MapPin size={48} className="text-yellow-accent mx-auto mb-4" />
              <p className="text-muted-foreground font-display font-bold">
                Mapa Interativo - Clique para abrir no Google Maps
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black-primary text-white border-t border-muted py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-display font-bold text-lg mb-4 text-yellow-accent">FAZCASA</h4>
              <p className="text-gray-400 text-sm">
                Materiais de construção de qualidade desde 2010.
              </p>
            </div>
            <div>
              <h4 className="font-display font-bold text-lg mb-4">Navegação</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-yellow-accent transition-industrial">Apresentação</button></li>
                <li><button onClick={() => scrollToSection('products')} className="hover:text-yellow-accent transition-industrial">Compras</button></li>
                <li><button onClick={() => scrollToSection('gallery')} className="hover:text-yellow-accent transition-industrial">Galeria</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-yellow-accent transition-industrial">Contato</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-lg mb-4">Produtos</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#products" className="hover:text-yellow-accent transition-industrial">Cimentos</a></li>
                <li><a href="#products" className="hover:text-yellow-accent transition-industrial">Tijolos</a></li>
                <li><a href="#products" className="hover:text-yellow-accent transition-industrial">Agregados</a></li>
                <li><a href="#products" className="hover:text-yellow-accent transition-industrial">Ferramentas</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-lg mb-4">Redes Sociais</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-yellow-accent text-black-primary flex items-center justify-center hover:bg-yellow-500 transition-industrial font-bold">f</a>
                <a href="#" className="w-10 h-10 bg-yellow-accent text-black-primary flex items-center justify-center hover:bg-yellow-500 transition-industrial font-bold">@</a>
                <a href="#" className="w-10 h-10 bg-yellow-accent text-black-primary flex items-center justify-center hover:bg-yellow-500 transition-industrial font-bold">in</a>
              </div>
            </div>
          </div>

          <div className="border-t border-muted pt-8 text-center text-sm text-gray-400">
            <p>© 2024 FAZCASA Materiais de Construção LTDA. Todos os direitos reservados.</p>
            <p className="mt-2">Desenvolvido com profissionalismo e qualidade.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
