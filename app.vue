<script setup lang="ts">
import { career, featured, person, practices, projects, skills } from '~/data/site'

const copied = ref(false)
const emailText = ref<HTMLElement | null>(null)

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(person.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    // Clipboard refused (older browser / embedded view): select the address so it can be copied by hand.
    const range = document.createRange()
    if (emailText.value) {
      range.selectNodeContents(emailText.value)
      window.getSelection()?.removeAllRanges()
      window.getSelection()?.addRange(range)
    }
  }
}
</script>

<template>
  <a href="#conteudo" class="skip-link">Pular para o conteúdo</a>

  <header class="top">
    <div class="wrap top__inner">
      <a href="#inicio" class="brand" aria-label="Rafaela Amary, voltar ao início">
        <span class="brand__mark" aria-hidden="true">RA</span>
        <span class="brand__name">{{ person.name }}</span>
      </a>
      <nav class="top__nav" aria-label="Seções">
        <a href="#projetos">Projetos</a>
        <a href="#trajetoria">Trajetória</a>
        <a href="#contato">Contato</a>
      </nav>
    </div>
  </header>

  <main id="conteudo">
    <section id="inicio" class="wrap hero">
      <div class="hero__text">
        <h1>{{ person.name }}</h1>
        <p class="hero__role">{{ person.role }} · {{ person.focus.join(' · ') }}</p>
        <p class="hero__pitch">
          Construo backend de sistemas financeiros: pagamentos, cobrança recorrente, conciliação, nota fiscal e
          contabilidade. Na Qeevo desde 2021, de estagiária a líder de suporte e desenvolvedora backend, com Ruby on
          Rails, PHP/Laravel, PostgreSQL e eventos em Kafka. Fora do trabalho, projetos pessoais do banco ao app.
        </p>
        <div class="actions">
          <a class="btn" :href="person.linkedin" target="_blank" rel="noopener">LinkedIn</a>
          <a class="btn btn--soft" :href="person.github" target="_blank" rel="noopener">GitHub</a>
          <a class="text-link" href="#contato">Falar comigo</a>
        </div>
      </div>
      <dl class="facts" aria-label="Resumo">
        <div><dt>Hoje</dt><dd>Desenvolvedora Backend na Qeevo Group</dd></div>
        <div><dt>Base</dt><dd>Ruby on Rails, PHP/Laravel, PostgreSQL e Kafka</dd></div>
        <div><dt>No dia a dia</dt><dd>Claude Code com instruções de projeto e skills</dd></div>
        <div><dt>Trajetória</dt><dd>Mais de 3 anos de experiência, crescendo na mesma empresa desde 2021</dd></div>
        <div><dt>Formação</dt><dd>Ciência da Computação, UNIP</dd></div>
        <div><dt>Onde</dt><dd>{{ person.location }}</dd></div>
      </dl>
    </section>

    <section id="projetos" class="wrap section" aria-labelledby="projetos-titulo">
      <div class="section__head">
        <h2 id="projetos-titulo">Projetos pessoais, do banco ao app</h2>
        <p class="section__sub">Projetos para uso pessoal, onde decido do modelo de dados à interface. Nenhum está publicado: rodam na minha máquina e os repositórios são privados. Mostro o código numa conversa.</p>
      </div>

      <article class="featured">
        <div class="featured__text">
          <p class="status">{{ featured.status }}</p>
          <h3>{{ featured.name }}</h3>
          <p class="tagline">{{ featured.tagline }}</p>
          <p>{{ featured.problem }}</p>
          <ul class="shows">
            <li v-for="item in featured.shows" :key="item">{{ item }}</li>
          </ul>
          <ul class="tags" aria-label="Tecnologias">
            <li v-for="t in featured.stack" :key="t">{{ t }}</li>
          </ul>
        </div>
        <img class="featured__shot" :src="featured.image" :alt="featured.imageAlt" width="1280" height="720" loading="lazy">
      </article>

      <div class="grid">
        <article v-for="p in projects" :key="p.name" class="project">
          <p class="status">{{ p.status }}</p>
          <h3>{{ p.name }}</h3>
          <p class="tagline">{{ p.tagline }}</p>
          <p class="project__problem">{{ p.problem }}</p>
          <ul class="shows">
            <li v-for="item in p.shows" :key="item">{{ item }}</li>
          </ul>
          <ul class="tags" aria-label="Tecnologias">
            <li v-for="t in p.stack" :key="t">{{ t }}</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="wrap section" aria-labelledby="praticas-titulo">
      <div class="section__head">
        <h2 id="praticas-titulo">Como eu trabalho</h2>
      </div>
      <div class="practices">
        <div v-for="pr in practices" :key="pr.title" class="practice">
          <h3>{{ pr.title }}</h3>
          <p>{{ pr.body }}</p>
        </div>
      </div>
    </section>

    <section id="trajetoria" class="wrap section" aria-labelledby="trajetoria-titulo">
      <div class="section__head">
        <h2 id="trajetoria-titulo">Trajetória</h2>
        <p class="section__sub">{{ career.company }} ({{ career.formerly }}) · {{ career.place }}</p>
      </div>
      <ol class="roles">
        <li v-for="r in career.roles" :key="r.title" class="role">
          <div class="role__head">
            <h3>{{ r.title }}</h3>
            <span class="role__period">{{ r.period }}</span>
          </div>
          <ul>
            <li v-for="pt in r.points" :key="pt">{{ pt }}</li>
          </ul>
        </li>
      </ol>
      <p class="education"><span>Formação</span>{{ career.education }}</p>
    </section>

    <section class="wrap section" aria-labelledby="stack-titulo">
      <div class="section__head">
        <h2 id="stack-titulo">Stack</h2>
      </div>
      <dl class="skills">
        <div v-for="s in skills" :key="s.group">
          <dt>{{ s.group }}</dt>
          <dd>{{ s.items.join(' · ') }}</dd>
        </div>
      </dl>
    </section>

    <section id="contato" class="wrap section contact" aria-labelledby="contato-titulo">
      <div class="section__head">
        <h2 id="contato-titulo">Vamos conversar</h2>
      </div>
      <div class="contact__body">
        <p class="contact__lead">
          Aberta a conversas sobre vagas de backend, especialmente em pagamentos e sistemas financeiros. Se quiser ver o código de algum
          dos projetos acima, é só pedir.
        </p>
        <ul class="contact__list">
          <li>
            <span class="contact__label">E-mail</span>
            <span ref="emailText" class="contact__value">{{ person.email }}</span>
            <button type="button" class="text-link" @click="copyEmail">{{ copied ? 'Copiado' : 'Copiar' }}</button>
            <span class="sr-only" aria-live="polite">{{ copied ? 'E-mail copiado' : '' }}</span>
          </li>
          <li>
            <span class="contact__label">LinkedIn</span>
            <a class="contact__value" :href="person.linkedin" target="_blank" rel="noopener">linkedin.com/in/rafaela-amary</a>
          </li>
          <li>
            <span class="contact__label">GitHub</span>
            <a class="contact__value" :href="person.github" target="_blank" rel="noopener">github.com/rafaamary</a>
          </li>
        </ul>
      </div>
    </section>
  </main>

  <footer class="wrap foot">
    <span>{{ person.name }} · {{ person.location }}</span>
  </footer>
</template>
