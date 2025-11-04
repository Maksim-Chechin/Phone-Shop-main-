<template>
  <div class="footer">
    <div class="footerContainer">
      <div class="footerTitle">
        <h3>glance<span> Магазин цифровой техники</span></h3>
        <p>Мы не просто продаём технику — мы подбираем решения для вашего комфорта и успеха.</p>
      </div>
      <div class="footInfoColumn">
        <div class="footerContacts">
          <div>
            <p><span>Наш адрес</span> г. Одинцово, пр. Будапештсткая, 40</p>
          </div>
          <div>
            <p><span>Свяжитесь с нами</span> +7 (922) 022-94-82</p>
          </div>
          <div>
            <p><span>Напишите нам</span>janis62@yahoo.com</p>
          </div>
        </div>
        <div class="footerMenu">
          <ul>
            <li><a href="#">Услуги</a></li>
            <li><a href="#">О магазине</a></li>
            <li><a href="#">Сертификаты</a></li>
            <li><a href="#">Отзывы</a></li>
          </ul>
        </div>
        <div class="footerSpecialists">
          <h3>Миронов Александр <span>Специалист по продажам</span></h3>
          <p>
            Наш магазин — это место, где технологии становятся ближе. Мы предлагаем широкий выбор
            ноутбуков, смартфонов, компьютеров и аксессуаров от ведущих брендов. У нас вы найдёте
            только проверенную технику, честные цены и грамотные консультации.
          </p>
          <button class="btnCart">Задать вопрос</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {}
</script>

<style lang="scss">
.footer {
  background: rgb(34, 34, 34);
  color: rgb(255, 255, 255);
}

.footerContainer {
  max-width: 1280px;
  margin: 0 auto;
  padding: 80px 0;
  font-size: 14px;
}

.footerTitle {
  display: grid;
  grid-template-columns: 300px 1fr;
  justify-content: space-between;
  align-items: center;
  gap: 180px;
  margin: 0 0 50px 0;

  span {
    display: block;
  }
}

.footInfoColumn {
  display: grid;
  grid-template-columns: 40% 30% 30%;
  padding: 50px 0 0 0;
  border-top: 1px solid rgb(140, 140, 140);
}

.footerContacts {
  display: flex;
  flex-direction: column;
  gap: 20px;

  p {
    width: 420px;
    height: 55px;
    font-size: 16px;
    font-weight: 700;
    line-height: 150%;
  }

  span {
    display: block;
    color: rgb(140, 140, 140);
    font-size: 12px;
    font-weight: 700;
    line-height: 120%;
    text-transform: uppercase;
  }
}

.footerMenu {
  ul {
    font-weight: 700;
    text-transform: uppercase;
    line-height: 250%;
  }
}

.footerSpecialists {
  h3 {
    position: relative;
    padding: 0 0 40px 90px;
    font-size: 20px;
    font-weight: 700;
    line-height: 150%;

    &::before {
      content: '';
      position: absolute;
      background: url('@/assets/icons/avatarSpecialist.svg') no-repeat;
      top: 0;
      left: 0;
      width: 65px;
      height: 65px;
    }
  }

  span {
    display: block;
    font-size: 14px;
    font-weight: 300;
    line-height: 120%;
  }

  p {
    font-size: 14px;
    font-weight: 400;
    line-height: 150%;
  }

  button {
    margin: 25px 0;
  }
}
</style>
