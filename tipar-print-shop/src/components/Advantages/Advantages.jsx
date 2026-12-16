import { ClipboardCheck, Printer, Layers } from "lucide-react";

const advantages = [
  {
    id: 1,
    icon: ClipboardCheck,
    title: "Заявка онлайн 24/7",
    text: "Продукция, тираж, формат и срок за пару минут",
  },
  {
    id: 2,
    icon: Printer,
    title: "Офсетная и цифровая печать",
    text: "Шелкография, тиснение, лакировка и ламинация",
  },
  {
    id: 3,
    icon: Layers,
    title: "Полный цикл в одном месте",
    text: "Макет, печать, резка, фальцовка и брошюровка",
  },
];

function Advantages() {
  return (
    <section
      className="max-w-6xl
            mx-auto
            px-4
            mt-16"
    >
      <div
        className="grid
                grid-cols-1
                md:grid-cols-3
                gap-6
                rounded-2xl
                border
                bg-surface
                p-6"
      >
        {advantages.map((adv) => {
          const Icon = adv.icon;
          return (
            <div
              key={adv.id}
              className="flex
                                gap-3"
            >
              <Icon className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-sm">{adv.title}</h3>
                <p className="text-sm text-muted">{adv.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Advantages;
