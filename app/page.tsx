import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Моя первая админка
        </h1>
        
        <Card className="p-6 mb-4">
          <h2 className="text-xl font-semibold mb-2">Заказы с Kwork</h2>
          <p className="text-gray-600 mb-4">Тут будет таблица с заказами</p>
          <Button>Обновить</Button>
        </Card>
      </div>
    </div>
  )
}