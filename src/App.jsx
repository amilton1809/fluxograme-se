import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { MessageCircle, Phone, Mail, ChevronRight, Users, Target, TrendingUp, Award } from 'lucide-react'
import './App.css'
import { FadeIn } from './components/motion/FadeIn.jsx';

import { motion } from 'framer-motion';

// Import das imagens
import heroImage from './assets/l7GnBLUFuNeT.png'
import aboutImage from './assets/qVWpL7BuO3Ii.png'
import presentationIcon from './assets/8upccpI3WWvw.jpg'
import workshopIcon from './assets/h8sh4eRUN0U3.png'
import trainingIcon from './assets/cUoH7sieuHAF.jpg'
import consultingIcon from './assets/ZmMmk7nzsqgT.jpg'

import logoCompleto from './assets/logo-completo.png';
import fotoLaranja from './assets/fundadora-laranja.png';
import fotoVerde from './assets/fundadora-verde.png';
import logoIcone from './assets/logo-icone.png';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleWhatsApp = (service = '') => {
    const message = service
      ? `Olá! Gostaria de saber mais sobre ${service}.`
      : 'Olá! Gostaria de saber mais sobre os serviços da FLUXOGRAME-SE.'
    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const services = [
    {
      title: 'Palestras',
      description: 'Palestras inspiradoras sobre CX, liderança e performance para engajar sua equipe e transformar a cultura organizacional.',
      icon: presentationIcon,
      features: ['Conteúdo personalizado', 'Metodologia prática', 'Resultados mensuráveis']
    },
    {
      title: 'Workshops',
      description: 'Workshops práticos e interativos para desenvolver habilidades específicas em experiência do cliente e gestão.',
      icon: workshopIcon,
      features: ['Aprendizado hands-on', 'Ferramentas aplicáveis', 'Dinâmicas envolventes']
    },
    {
      title: 'Treinamentos',
      description: 'Programas de treinamento estruturados para capacitar equipes em performance e liderança de alta qualidade.',
      icon: trainingIcon,
      features: ['Trilhas personalizadas', 'Acompanhamento contínuo', 'Certificação']
    },
    {
      title: 'Consultoria',
      description: 'Consultoria estratégica personalizada para implementar soluções de CX e otimizar a performance organizacional.',
      icon: consultingIcon,
      features: ['Diagnóstico completo', 'Plano estratégico', 'Implementação guiada']
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-black text-white sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center px-6 h-20">

          {/* Logo */}
          <div className="flex items-center">
            <img src={logoCompleto} alt="FLUXOGRAME-SE Logo" className="w-48 h-auto mt-10" />
          </div>

          {/* Navegação */}
          <nav className="hidden md:flex space-x-6">
            <a href="#inicio" className="hover:text-orange-500 transition-colors">Início</a>
            <a href="#quem-somos" className="hover:text-orange-500 transition-colors">Quem Somos</a>
            <a href="#servicos" className="hover:text-orange-500 transition-colors">Serviços</a>
            <a href="#contato" className="hover:text-orange-500 transition-colors">Contato</a>
          </nav>

          {/* Botão WhatsApp */}
          <Button
            onClick={() => handleWhatsApp()}
            className="bg-green-500 hover:bg-green-600 text-white transition-transform duration-300 hover:scale-105"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            WhatsApp
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative bg-gradient-to-r from-black via-gray-900 to-black text-white px-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-12 min-h-[calc(100vh-80px)]">

          {/* Coluna de Texto */}
          <motion.div
            className="md:w-1/2 text-center md:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Transforme a <span className="text-orange-500">Experiência</span> do seu Cliente
            </h1>
            <p className="text-xl mb-8 text-gray-300">
              Metodologias práticas de CX, Gestão e Liderança para impulsionar seus resultados e criar uma cultura de excelência.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button
                onClick={() => handleWhatsApp()}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg"
              >
                Fale com um Especialista
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                onClick={() => document.getElementById('servicos').scrollIntoView({ behavior: 'smooth' })}
                className="bg-transparent border border-white text-white hover:bg-white hover:text-black transition-colors duration-300 px-8 py-3 text-lg"
              >
                Conheça Nossos Serviços
              </Button>
            </div>
          </motion.div>

          {/* Coluna da Imagem */}
          <motion.div
            className="md:w-1/2 flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            <div className="relative">
              <img
                src={fotoVerde}
                alt="Especialista FLUXOGRAME-SE"
                className="rounded-lg shadow-2xl w-auto h-auto max-w-none md:w-[150%] md:max-w-[150%]"
              />
              <FadeIn delay={0.8}>
                <div className="absolute -bottom-6 -left-6 bg-green-500 text-white p-4 rounded-lg shadow-lg">
                  <div className="flex items-center space-x-2">
                    <Award className="w-6 h-6" />
                    <span className="font-semibold">Resultados Comprovados</span>
                  </div>
                </div>
              </FadeIn>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">500+</div>
              <div className="text-gray-600">Empresas Atendidas</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-500 mb-2">95%</div>
              <div className="text-gray-600">Satisfação dos Clientes</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">10+</div>
              <div className="text-gray-600">Anos de Experiência</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-500 mb-2">1000+</div>
              <div className="text-gray-600">Profissionais Capacitados</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quem Somos Section */}
      <section id="quem-somos" className="py-20 px-6 overflow-hidden">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <img
              src={fotoLaranja}
              alt="Fundadora da FLUXOGRAME-SE"
              className="rounded-lg shadow-lg w-full max-w-sm mx-auto h-auto"
            />
          </FadeIn>
          <FadeIn delay={0.4}>
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              Quem <span className="text-orange-500">Somos</span>
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              A FLUXOGRAME-SE é especializada em transformar organizações através da experiência do cliente,
              liderança eficaz e performance de alta qualidade. Nossa missão é capacitar empresas e profissionais
              para alcançarem resultados excepcionais.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              Com metodologias comprovadas e uma abordagem prática, ajudamos nossos clientes a construir
              culturas organizacionais centradas no cliente, desenvolvendo lideranças inspiradoras e
              equipes de alta performance.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center space-x-3">
                <Users className="w-6 h-6 text-orange-500" />
                <span className="text-gray-700">Experiência do Cliente</span>
              </div>
              <div className="flex items-center space-x-3">
                <Target className="w-6 h-6 text-green-500" />
                <span className="text-gray-700">Liderança</span>
              </div>
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-6 h-6 text-orange-500" />
                <span className="text-gray-700">Performance</span>
              </div>
              <div className="flex items-center space-x-3">
                <Award className="w-6 h-6 text-green-500" />
                <span className="text-gray-700">Gestão</span>
              </div>
            </div>
            <Button
              onClick={() => handleWhatsApp()}
              className="bg-black hover:bg-gray-800 text-white px-6 py-3"
            >
              Saiba Mais Sobre Nós
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* Serviços Section */}
      <section id="servicos" className="bg-gray-50 py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Nossas <span className="text-orange-500">Soluções</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos soluções completas para transformar sua organização através de metodologias
              práticas e resultados mensuráveis.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <FadeIn key={index} delay={0.2 + index * 0.1}>
                <Card className="hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-0 shadow-lg h-full flex flex-col">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                      <img
                        src={service.icon}
                        alt={service.title}
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-grow">
                    <CardDescription className="text-gray-600 mb-4 flex-grow">
                      {service.description}
                    </CardDescription>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <ChevronRight className="w-4 h-4 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      onClick={() => handleWhatsApp(service.title)}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white mt-auto"
                    >
                      Solicitar Orçamento
                    </Button>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Contato Section */}
      <section id="contato" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Vamos <span className="text-orange-500">Conversar</span>?
            </h2>
            <p className="text-xl text-gray-600">
              Entre em contato conosco e descubra como podemos transformar sua organização.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Formulário */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">Envie sua Mensagem</CardTitle>
                <CardDescription>
                  Preencha o formulário e entraremos em contato em breve.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div>
                    <Input
                      name="name"
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <Input
                      name="email"
                      type="email"
                      placeholder="Seu e-mail"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Sua mensagem"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full h-32"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-black hover:bg-gray-800 text-white"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Enviar Mensagem
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contatos Diretos */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-gray-900">Contato Direto</h3>
                <div className="space-y-4">
                  <Button
                    onClick={() => handleWhatsApp()}
                    className="w-full bg-green-500 hover:bg-green-600 text-white justify-start text-left p-6 h-auto"
                  >
                    <MessageCircle className="w-6 h-6 mr-4" />
                    <div>
                      <div className="font-semibold">WhatsApp</div>
                      <div className="text-sm opacity-90">Resposta imediata</div>
                    </div>
                  </Button>

                  <div className="bg-gray-50 p-6 rounded-lg">
                    <div className="flex items-center space-x-4 mb-4">
                      <Mail className="w-6 h-6 text-orange-500" />
                      <div>
                        <div className="font-semibold text-gray-900">E-mail</div>
                        <div className="text-gray-600">contato@fluxograme-se.com.br</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Phone className="w-6 h-6 text-green-500" />
                      <div>
                        <div className="font-semibold text-gray-900">Telefone</div>
                        <div className="text-gray-600">(11) 99999-9999</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 p-6 rounded-lg">
                <h4 className="font-bold text-gray-900 mb-2">Por que escolher a FLUXOGRAME-SE?</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-orange-500 mr-2" />
                    Metodologia comprovada
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-orange-500 mr-2" />
                    Resultados mensuráveis
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-orange-500 mr-2" />
                    Acompanhamento personalizado
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>

              <div className="flex items-center">
                <img src={logoCompleto} alt="FLUXOGRAME-SE Logo" className="w-48 h-auto mt-10" />
              </div>

              <p className="text-gray-400 mb-4">
                Transformando organizações através da experiência do cliente, liderança e performance.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Serviços</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Palestras</li>
                <li>Workshops</li>
                <li>Treinamentos</li>
                <li>Consultoria</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contato</h4>
              <div className="space-y-2 text-gray-400">
                <div>contato@fluxograme-se.com.br</div>
                <div>(11) 99999-9999</div>
                <Button
                  onClick={() => handleWhatsApp()}
                  className="bg-green-500 hover:bg-green-600 text-white mt-4 transition-transform duration-300 hover:scale-105"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 FLUXOGRAME-SE. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => handleWhatsApp()}
          className="bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 shadow-lg transition-transform duration-300 hover:scale-110"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </div>
    </div>
  )
}

export default App

