import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MessageCircle, Send } from 'lucide-react'

// Варианты анимации для секций
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }
  }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
}

function App() {
  const [propertyPrice, setPropertyPrice] = useState('')
  const [discount, setDiscount] = useState(0)

  // Укажите здесь ваши контакты
  const TELEGRAM_USERNAME = 'halliilll' // Замените на ваш Telegram username
  const WHATSAPP_NUMBER = '79054105888' // Замените на ваш WhatsApp номер (без + и пробелов)

  const calculateDiscount = (price: string) => {
    setPropertyPrice(price)
    const numPrice = Number.parseFloat(price.replace(/\s/g, ''))

    if (numPrice && numPrice > 0) {
      // Расчет скидки: 1.5-3% в зависимости от стоимости
      let discountPercent = 1.5
      if (numPrice >= 10000000) {
        discountPercent = 3
      } else if (numPrice >= 5000000) {
        discountPercent = 2.7
      } else if (numPrice >= 3000000) {
        discountPercent = 2
      }

      const discountAmount = numPrice * (discountPercent / 100)
      setDiscount(discountAmount)
    } else {
      setDiscount(0)
    }
  }

  const formatPrice = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    return numbers.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  }

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPrice(e.target.value)
    calculateDiscount(formatted)
  }

  const handleTelegramClick = () => {
    window.open(`https://t.me/${TELEGRAM_USERNAME}`, '_blank')
  }

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Здравствуйте! Я хочу узнать о скидках на недвижимость.')
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.header
        className="border-b bg-white/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Скидки на жилье</h1>
          <Button variant="outline" onClick={() => {
            document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' })
          }}>
            Получить скидку
          </Button>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="py-32 px-6 mt-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="text-5xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Получите скидку на первичное жилье
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Мы поможем вам получить дополнительную скидку от застройщика.
            Просто свяжитесь с нами через Telegram или WhatsApp.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Button size="lg" onClick={() => {
              document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' })
            }}>
              Связаться с нами!
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Calculator Section */}
      <motion.section
        className="py-16 px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Калькулятор скидки
            </h3>
            <p className="text-gray-600">
              Узнайте примерную скидку для вашей квартиры
            </p>
          </div>

          <Card className="shadow-lg">
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="price" className="text-base">Стоимость квартиры, ₽</Label>
                  <Input
                    id="price"
                    value={propertyPrice}
                    onChange={handlePriceChange}
                    placeholder="5 000 000"
                    className="text-lg h-12"
                  />
                </div>

                {discount > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-gray-50 rounded-lg p-6 border-2 border-gray-900"
                  >
                    <div className="text-center">
                      <p className="text-gray-600 mb-2">Возможная скидка</p>
                      <p className="text-4xl font-bold text-gray-900">
                        {discount.toLocaleString('ru-RU')} ₽
                      </p>
                      <p className="text-sm text-gray-500 mt-2">
                        Это приблизительная оценка. Точную скидку мы рассчитаем индивидуально.
                      </p>
                    </div>
                  </motion.div>
                )}

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex gap-3">
                    <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm text-blue-900">
                      Скидка зависит от застройщика, сроков покупки и других факторов.
                      Свяжитесь с нами для точного расчета.
                    </p>
                  </div>
                </div>

                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => {
                    document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Узнать точную скидку
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.section>

      {/* How it works */}
      <motion.section
        className="py-16 px-6 bg-gray-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Как это работает
          </h3>
          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
          >
            <motion.div variants={cardVariant}>
              <Card className="border-none shadow-sm h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                    1
                  </div>
                  <CardTitle>Найдите квартиру</CardTitle>
                  <CardDescription>
                    Выберите понравившееся жилье на сайте застройщика
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>

            <motion.div variants={cardVariant}>
              <Card className="border-none shadow-sm h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                    2
                  </div>
                  <CardTitle>Свяжитесь с нами</CardTitle>
                  <CardDescription>
                    Напишите нам в Telegram или WhatsApp с ссылкой на квартиру
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>

            <motion.div variants={cardVariant}>
              <Card className="border-none shadow-sm h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                    3
                  </div>
                  <CardTitle>Получите скидку</CardTitle>
                  <CardDescription>
                    Мы свяжемся с вами и поможем оформить максимальную скидку
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        id="form-section"
        className="py-20 px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Свяжитесь с нами
            </h3>
            <p className="text-gray-600">
              Выберите удобный способ связи
            </p>
          </div>

          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <Button
                  onClick={handleTelegramClick}
                  className="w-full h-16 text-lg"
                  size="lg"
                >
                  <Send className="w-6 h-6 mr-3" />
                  Написать в Telegram
                </Button>

                <Button
                  onClick={handleWhatsAppClick}
                  className="w-full h-16 text-lg bg-green-600 hover:bg-green-700"
                  size="lg"
                >
                  <MessageCircle className="w-6 h-6 mr-3" />
                  Написать в WhatsApp
                </Button>

                <div className="bg-gray-50 rounded-lg p-4 mt-6">
                  <div className="flex gap-3">
                    <svg className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm text-gray-700">
                      При обращении укажите ссылку на интересующую квартиру.
                      Мы ответим вам в течение нескольких часов.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.section>

      {/* Benefits */}
      <motion.section
        className="py-16 px-6 bg-gray-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Преимущества работы с нами
          </h3>
          <motion.div
            className="grid md:grid-cols-2 gap-8"
            variants={staggerContainer}
          >
            <motion.div className="flex gap-4" variants={cardVariant}>
              <div className="w-12 h-12 rounded-lg bg-gray-900 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">Дополнительные скидки</h4>
                <p className="text-gray-600">
                  Получите скидку, которая недоступна при прямом обращении
                </p>
              </div>
            </motion.div>

            <motion.div className="flex gap-4" variants={cardVariant}>
              <div className="w-12 h-12 rounded-lg bg-gray-900 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">Быстрый ответ</h4>
                <p className="text-gray-600">
                  Связываемся с клиентами в течение нескольких часов
                </p>
              </div>
            </motion.div>

            <motion.div className="flex gap-4" variants={cardVariant}>
              <div className="w-12 h-12 rounded-lg bg-gray-900 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">Бесплатно</h4>
                <p className="text-gray-600">
                  Наши услуги полностью бесплатны для покупателей
                </p>
              </div>
            </motion.div>

            <motion.div className="flex gap-4" variants={cardVariant}>
              <div className="w-12 h-12 rounded-lg bg-gray-900 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">Помощь с оформлением</h4>
                <p className="text-gray-600">
                  Поможем со всеми документами и процессом покупки
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="border-t py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-gray-600">
          <p>&copy; 2025 Скидки на жилье. Все права защищены.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
