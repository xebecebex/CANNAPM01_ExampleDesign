import { Breadcrumbs, Button, Card, Dialog, Select, Text, TextInput, ThemeProvider } from '@gravity-ui/uikit'
import { useLayoutEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const art = {
  apps: '3355a94a66f12cd1.svg', projects: '1b140972dc0334d5.svg', active: 'c9a0621c662eefb3.svg',
  boxes: '963e6ce80ad54964.svg', clock: 'c74bf13daa16d22e.svg', cloud: 'daf58646e555a549.svg',
  team: '7e8e25a6a99e8e32.svg', robot: '64c2a8ee7e8b81ca.svg', code: 'a555c303670e06ed.svg',
  plus: '500fc56b3055abea.svg', settings: '2bd4c2c883b63f95.svg', help: 'f7b4f2657ff86b70.svg',
  avatar: '49c3ff0722d4bec5.png', search: 'c835201af0d13cbc.svg', clear: 'd94b9c912f91f7e0.svg',
  bell: 'fb0980fcd8849a4f.svg', mail: '49df7e812cd0f3a1.svg', right: '9fcc317d0499ac1a.svg',
  edit: 'f02de703a687cfa2.svg', ring: '123ff2926d93bb0f.svg', mic: '71da0eaca759a675.svg',
  requestEdit: 'f318067b9dc70f58.svg', chart: '122a95655eabf01f.svg', file: '2213b56607c076db.svg',
  undo: '8f7a38e00fdfcfed.svg', redo: '740c1ae0755c6df6.svg', bold: 'b7da4da9efcc874b.svg',
  italic: 'd8a1bbabe4ebbc56.svg', underline: '96ad75fdf4797aa0.svg', strike: '1d893b9e8c71b005.svg',
  heading: '4102c39b4279ec61.svg', down: 'd22eee4eb8d60c68.svg', list: '136c2cb412ad90b4.svg',
  color: '2d430b3084ab0446.svg', link: '26e27421d46d57a9.svg', more: 'b0fe57e053348f05.svg',
  audience: '0befd8cfd71b1e57.svg', send: '61e7406536a679a0.svg',
  xAxis: '4b30885b567fb59d.svg', yAxis: 'c0d7f51715ddbb3b.svg', xGuide: '1c5d49bcb7778238.svg',
  yGuide: 'ec8137202d4b1938.svg', line: '922f81df2ba47d2c.svg', points: 'ecf1aaddf67451e2.svg',
} as const

type Art = keyof typeof art
type OpenPanel = (title: string) => void

function Artwork({ name }: { name: Art }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className="text-note" aria-hidden="true">{name === 'avatar' ? 'ИН' : '◇'}</span>
  return <img className="block max-w-none" alt="" src={`/assets/${art[name]}`} onError={() => setFailed(true)} />
}

function IconButton({ icon, label, action, className = '', children, keepFocus = false, pressed }: {
  icon: Art; label: string; action?: () => void; className?: string; children?: ReactNode; keepFocus?: boolean; pressed?: boolean
}) {
  return (
    <Button size="l" view="flat" aria-label={label} title={label} aria-pressed={pressed}
      className={`glass-icon ${className}`} onClick={action}
      onMouseDown={keepFocus ? (event) => event.preventDefault() : undefined}>
      {children}<Artwork name={icon} />
    </Button>
  )
}

const sections: { title: string; icon: Art }[] = [
  { title: 'Проекты', icon: 'projects' }, { title: 'Сервисы', icon: 'boxes' },
  { title: 'Трудозатраты', icon: 'clock' }, { title: 'Облако', icon: 'cloud' },
  { title: 'Команда', icon: 'team' }, { title: 'Помощник', icon: 'robot' },
  { title: 'Репозитории', icon: 'code' },
]
const tiles = [
  { title: 'Проекты', action: '4 проекта' },
  { title: 'Трудозатраты', action: 'Аналитика по трудозатратам' },
  { title: 'Ресурсное планирование', action: 'Внести планы' },
]
const audienceOptions = ['Все', 'Команда проекта', 'Только я'].map((value) => ({ value, content: value }))

function Rail({ open }: { open: OpenPanel }) {
  return (
    <aside className="glass-rail flex min-w-0 flex-col items-center justify-between gap-3 max-md:flex-row">
      <nav aria-label="Разделы" className="glass-panel rail-stack flex w-full flex-col items-center rounded-full py-4 max-md:flex-row max-md:justify-between max-md:px-1 max-md:py-1">
        {sections.map(({ title, icon }, index) => (
          <IconButton key={icon} label={title} icon={icon} action={() => open(title)} pressed={index === 0 ? true : undefined}>
            {index === 0 && <span className="pointer-events-none absolute inset-0 grid place-items-center"><Artwork name="active" /></span>}
          </IconButton>
        ))}
        <IconButton label="Добавить проект" icon="plus" action={() => open('Добавить проект')} className="add-control" />
      </nav>
      <nav aria-label="Профиль и помощь" className="glass-panel rail-stack flex w-full flex-col items-center rounded-full pt-2 max-md:hidden">
        <IconButton label="Настройки" icon="settings" action={() => open('Настройки')} />
        <IconButton label="Справка" icon="help" action={() => open('Справка')} />
        <IconButton label="Профиль" icon="avatar" action={() => open('Профиль')} className="avatar-control" />
      </nav>
    </aside>
  )
}

function Metric({ title, value, note, open }: { title: string; value: string; note?: string; open: OpenPanel }) {
  return (
    <Card view="outlined" className="glass-panel glass-card flex min-w-0 flex-col justify-between gap-2 px-4 pb-4 pt-1">
      <div className="flex min-w-0 items-center justify-between">
        <Breadcrumbs separator="/" aria-label={title} className="metric-path min-w-0" onAction={() => open(title)}>
          <Breadcrumbs.Item>{title}</Breadcrumbs.Item><Breadcrumbs.Item>ИНК</Breadcrumbs.Item>
        </Breadcrumbs>
        <IconButton icon="edit" label={`Изменить: ${title}`} action={() => open(title)} className="metric-edit" />
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <Text as="p" className="metric-number">{value}</Text>
          {note && <Text as="p" className="text-note">{note}</Text>}
        </div>
        {note ? <span className="metric-bars flex shrink-0 items-end" aria-hidden="true">
          {[1, 0, 1, 0, 1, 0].map((high, i) => <span key={i} data-high={high} />)}
        </span> : <span className="metric-ring grid shrink-0 place-items-center"><Artwork name="ring" /></span>}
      </div>
    </Card>
  )
}

const formatGroups: { label: string; icon: Art; command: string; value?: string; arrow?: boolean }[][] = [
  [{ label: 'Отменить', icon: 'undo', command: 'undo' }, { label: 'Повторить', icon: 'redo', command: 'redo' }],
  [
    { label: 'Полужирный', icon: 'bold', command: 'bold' }, { label: 'Курсив', icon: 'italic', command: 'italic' },
    { label: 'Подчёркивание', icon: 'underline', command: 'underline' }, { label: 'Зачёркивание', icon: 'strike', command: 'strikeThrough' },
  ],
  [
    { label: 'Заголовок', icon: 'heading', command: 'formatBlock', value: 'h3', arrow: true },
    { label: 'Список', icon: 'list', command: 'insertUnorderedList', arrow: true },
    { label: 'Сиреневый текст', icon: 'color', command: 'foreColor', value: '#c9befc', arrow: true },
    { label: 'Добавить ссылку', icon: 'link', command: 'createLink' },
  ],
  [{ label: 'Сбросить форматирование', icon: 'more', command: 'removeFormat' }],
]

type Message = { parts: { text: string; html: ReactNode }[]; audience: string }

function formattedContent(root: Node): ReactNode {
  return Array.from(root.childNodes, (node, index) => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent
    if (!(node instanceof HTMLElement)) return null
    const inner = formattedContent(node)
    switch (node.tagName) {
      case 'BR': return <br key={index} />
      case 'B': case 'STRONG': return <strong key={index}>{inner}</strong>
      case 'I': case 'EM': return <em key={index}>{inner}</em>
      case 'U': return <u key={index}>{inner}</u>
      case 'S': case 'STRIKE': return <s key={index}>{inner}</s>
      case 'H3': return <Text key={index} as="h3" variant="subheader-2">{inner}</Text>
      case 'DIV': case 'P': return <div key={index}>{inner}</div>
      case 'UL': return <ul key={index} className="list-disc ps-5">{inner}</ul>
      case 'LI': return <li key={index}>{inner}</li>
      case 'FONT': case 'SPAN': return <span key={index} className="text-glass-accent">{inner}</span>
      case 'A': return node instanceof HTMLAnchorElement && /^https?:\/\//i.test(node.href)
        ? <Button key={index} href={node.href} target="_blank" rel="noreferrer" view="flat">{inner}</Button>
        : <span key={index}>{inner}</span>
      default: return <span key={index}>{inner}</span>
    }
  })
}

function Composer({ editor, post, open }: {
  editor: React.RefObject<HTMLDivElement | null>; post: (value: Message) => void; open: (selection?: Range) => void
}) {
  const [audience, setAudience] = useState('Все')
  const [empty, setEmpty] = useState(true)
  const remember = useRef<Range | null>(null)
  const update = () => setEmpty(!editor.current?.innerText.trim())

  function format(command: string, value?: string) {
    const selection = window.getSelection()
    const range = selection?.rangeCount ? selection.getRangeAt(0) : remember.current
    const validRange = range && editor.current?.contains(range.commonAncestorContainer) ? range.cloneRange() : remember.current
    if (command === 'createLink') return open(validRange ?? undefined)
    editor.current?.focus()
    if (validRange && selection) {
      selection.removeAllRanges()
      selection.addRange(validRange)
    }
    document.execCommand(command, false, value)
    update()
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    const element = editor.current
    const text = element?.innerText.trim()
    if (!element || !text) return
    post({ parts: [{ text, html: formattedContent(element) }], audience })
    element.replaceChildren()
    remember.current = null
    setEmpty(true)
  }

  return (
    <Card view="outlined" className="glass-panel glass-card min-w-0">
      <form onSubmit={submit} className="flex h-full flex-col px-3 pb-1">
        <div role="group" aria-label="Форматирование сообщения" className="format-bar flex flex-wrap items-center">
          {formatGroups.map((group, index) => (
            <div key={index} className="format-group flex items-center">
              {group.map(({ icon, label, command, value, arrow }) => (
                <IconButton key={icon} icon={icon} label={label} keepFocus action={() => format(command, value)}
                  className={arrow ? 'format-dropdown' : ''}>
                  {arrow && <span className="format-arrow"><Artwork name="down" /></span>}
                </IconButton>
              ))}
            </div>
          ))}
        </div>
        <div className="relative min-h-12 flex-1">
          {empty && <span className="text-note pointer-events-none absolute left-1 top-1">Добавить информационное сообщение</span>}
          <div ref={editor} contentEditable role="textbox" aria-multiline="true" aria-label="Добавить информационное сообщение"
            className="message-editor text-note relative min-h-12 max-h-36 overflow-auto rounded-md px-1 py-1 break-words"
            onInput={update} onBlur={() => {
              const selection = window.getSelection()
              if (selection?.rangeCount && editor.current?.contains(selection.anchorNode)) remember.current = selection.getRangeAt(0).cloneRange()
            }} onPaste={(event) => {
              event.preventDefault()
              document.execCommand('insertText', false, event.clipboardData.getData('text/plain'))
              update()
            }} onDrop={(event) => event.preventDefault()} />
        </div>
        <div className="flex items-center justify-between gap-2">
          <Select aria-label="Кому показать сообщение" options={audienceOptions} value={[audience]}
            onUpdate={([value]) => value && setAudience(value)}
            renderControl={({ ref, triggerProps }) => <Button {...triggerProps} ref={ref as React.Ref<HTMLButtonElement>} view="flat" className="audience-control">
              {audience}<Artwork name="audience" />
            </Button>} />
          <Button type="submit" view="flat" className="send-control" disabled={empty}>
            <Artwork name="send" />Отправить
          </Button>
        </div>
      </form>
    </Card>
  )
}

const chartLayers: { name: Art; x: number; y: number }[] = [
  { name: 'xAxis', x: 129.06, y: 68.99 }, { name: 'yAxis', x: 129.06, y: 68.49 },
  { name: 'xGuide', x: 126.81, y: 275.44 }, { name: 'yGuide', x: 126.81, y: 10.42 },
  { name: 'line', x: 126.81, y: 72.65 }, { name: 'points', x: 114.41, y: 69.20 },
]

function Activity() {
  const plot = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState([1, 1])
  useLayoutEffect(() => {
    const element = plot.current
    if (!element) return
    const measure = () => setScale([element.clientWidth / 1409, element.clientHeight / 313])
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return (
    <Card view="outlined" className="glass-panel glass-card activity-card relative">
      <figure ref={plot} className="absolute inset-0 overflow-hidden rounded-[inherit]" aria-label="Аналитика по активности: снижение, рост и небольшое снижение">
        <Text as="figcaption" className="activity-caption absolute z-10">Аналитика по активности</Text>
        <div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${scale[0]}, ${scale[1]})` }}>
          {chartLayers.map(({ name, x, y }) => <span key={name} className="absolute" style={{ left: x, top: y }}><Artwork name={name} /></span>)}
        </div>
        {[80, 60, 40, 20, 0].map((number, index) => <span key={number} className="axis-label absolute -translate-y-1/2" style={{ right: '93.35%', top: `${27.4 + index * 14.67}%` }}>{number}</span>)}
        {Array.from({ length: 5 }, (_, index) => <span key={index} className="axis-label absolute bottom-[3.33%] -translate-x-1/2" style={{ left: `${Math.min(95.2, 9 + index * 22.125)}%` }}>Text</span>)}
      </figure>
    </Card>
  )
}

const descriptions: Record<string, string> = {
  Сервисы: 'Подключённых сервисов в прототипе нет.',
  Облако: 'Облачные ресурсы не подключены.',
  Команда: 'Рабочая команда проекта ИНК.',
  Репозитории: 'Репозитории не подключены.',
  Справка: 'Используйте поиск по разделам, чтобы перейти к нужной карточке.',
  Профиль: 'Участник проекта ИНК.',
  Настройки: 'Активна тёмная стеклянная тема.',
  Помощник: 'Введите запрос в нижней строке. В прототипе запрос остаётся на этой странице.',
  'Голосовой запрос': 'Голосовой ввод не подключён. Запрос можно ввести текстом.',
}

export default function App() {
  const [search, setSearch] = useState('')
  const [panel, setPanel] = useState('')
  const [draft, setDraft] = useState('')
  const [request, setRequest] = useState('')
  const [status, setStatus] = useState('')
  const [projects, setProjects] = useState(['ИНК', 'Проект 02', 'Проект 03', 'Проект 04'])
  const [messages, setMessages] = useState<Message[]>([])
  const [days, setDays] = useState(7)
  const [load, setLoad] = useState(32.4)
  const [plan, setPlan] = useState('')
  const editor = useRef<HTMLDivElement>(null)
  const linkSelection = useRef<Range | undefined>(undefined)
  const open: OpenPanel = (title) => {
    setDraft(title === 'Трудозатраты' ? String(days) : title === 'Загрузка на проекте' ? String(load) : title === 'Ресурсное планирование' ? plan : '')
    setPanel(title)
  }
  const announce = (value: string) => setStatus(value)
  const projectLabel = new Intl.PluralRules('ru').select(projects.length)
  const results = [...new Set([...sections.map(({ title }) => title), ...tiles.map(({ title }) => title), ...projects])]
    .filter((title) => title.toLowerCase().includes(search.trim().toLowerCase()))
  const draftLabel = ({
    'Добавить проект': 'Название проекта', 'Трудозатраты': 'Осталось дней',
    'Загрузка на проекте': 'Загрузка, %', 'Ресурсное планирование': 'План работ', 'Добавить ссылку': 'Адрес ссылки',
  } as Record<string, string>)[panel]
  const numeric = panel === 'Трудозатраты' || panel === 'Загрузка на проекте'

  function submitPanel(event: FormEvent) {
    event.preventDefault()
    const value = draft.trim()
    if (!value) return
    if (panel === 'Добавить проект') setProjects((items) => [...items, value])
    if (panel === 'Трудозатраты') setDays(Number(value))
    if (panel === 'Загрузка на проекте') setLoad(Number(value))
    if (panel === 'Ресурсное планирование') setPlan(value)
    if (panel === 'Добавить ссылку') {
      if (!/^https?:\/\/\S+$/i.test(value)) {
        announce('Введите адрес, начинающийся с https:// или http://.')
        return
      }
      const previous = linkSelection.current
      setPanel('')
      requestAnimationFrame(() => {
        editor.current?.focus()
        if (previous) {
          const selection = window.getSelection()
          selection?.removeAllRanges()
          selection?.addRange(previous)
        }
        if (!previous || previous.collapsed) document.execCommand('insertText', false, value)
        else document.execCommand('createLink', false, value)
      })
      announce('Ссылка добавлена в редактор.')
      return
    }
    setPanel('')
    announce('Изменения сохранены на этой странице.')
  }

  function sendRequest(event: FormEvent) {
    event.preventDefault()
    if (!request.trim()) return
    setPanel('Запрос')
  }

  return (
    <ThemeProvider theme="dark" rootClassName="work-theme">
      <div className="workspace grid min-h-dvh">
        <header className="workspace-header grid min-w-0 grid-cols-[1fr_minmax(0,auto)_1fr] items-center gap-3">
          <IconButton icon="apps" label="Все разделы" action={() => open('Все разделы')} className="justify-self-start" />
          <form className="relative" role="search" onSubmit={(event) => { event.preventDefault(); if (search.trim() && results[0]) { open(results[0]); setSearch('') } }}>
            <TextInput className="search-control" size="l" value={search} onUpdate={setSearch}
              controlProps={{ 'aria-label': 'Поиск по разделам', onKeyDown: (event) => { if (event.key === 'Escape') setSearch('') } }}
              startContent={<span className="ps-3"><Artwork name="search" /></span>}
              endContent={<IconButton label="Очистить поиск" icon="clear" action={() => setSearch('')} />} />
            {search.trim() && <Card view="outlined" className="glass-panel glass-card search-results absolute top-full z-30 mt-2 min-w-full p-2">
              {results.length ? results.map((item) => <Button key={item} width="max" view="flat" onClick={() => { open(item); setSearch('') }}>{item}</Button>)
                : <Text as="p" className="p-2 whitespace-nowrap">Ничего не найдено</Text>}
            </Card>}
          </form>
          <div className="flex justify-self-end">
            <IconButton icon="bell" label="Уведомления" action={() => open('Уведомления')} />
            <IconButton icon="mail" label="Сообщения" action={() => open('Сообщения')} />
          </div>
        </header>

        <Rail open={open} />

        <main className="dashboard glass-panel flex min-w-0 flex-col">
          <section aria-label="Обзор" className="overview grid grid-cols-3 max-sm:grid-cols-1">
            {tiles.map(({ title, action }, index) => (
              <Card view="outlined" key={title} className="glass-panel glass-card overview-card flex min-w-0 flex-col justify-between overflow-hidden">
                <Text as="h2" className="tile-title">{title}</Text>
                <Button view="flat" className="tile-action self-start" onClick={() => open(title)}>
                  {index === 0 ? `${projects.length} ${projectLabel === 'one' ? 'проект' : projectLabel === 'few' ? 'проекта' : 'проектов'}` : action}<Artwork name="right" />
                </Button>
              </Card>
            ))}
          </section>

          <section aria-label="Показатели и сообщения" className="middle-row grid min-w-0 items-center">
            <div className="metrics grid min-w-0 grid-cols-2">
              <Metric title="Трудозатраты" value={`${days} ${new Intl.PluralRules('ru').select(days) === 'one' ? 'день' : new Intl.PluralRules('ru').select(days) === 'few' ? 'дня' : 'дней'}`} note={`${31 - days} из 31 заполнено`} open={open} />
              <Metric title="Загрузка на проекте" value={`${load}%`} open={open} />
            </div>
            <Composer editor={editor} post={(message) => { setMessages((items) => [...items, message]); announce('Сообщение добавлено в этой сессии.') }}
              open={(selection) => { linkSelection.current = selection; open('Добавить ссылку') }} />
          </section>

          <Activity />

          <form className="request-bar glass-panel flex max-w-full flex-wrap items-center justify-center gap-2 self-center rounded-full p-1.5" onSubmit={sendRequest}>
            <TextInput className="request-control min-w-0 flex-1" size="l" value={request} onUpdate={setRequest}
              controlProps={{ 'aria-label': 'Напишите Ваш запрос' }} placeholder="Напишите Ваш запрос"
              endContent={<IconButton icon="mic" label="Голосовой запрос" action={() => open('Голосовой запрос')} />} />
            <IconButton icon="requestEdit" label="Написать сообщение" action={() => editor.current?.focus()} className="quick-control" />
            <IconButton icon="chart" label="Аналитика по активности" action={() => open('Аналитика по активности')} className="quick-control" />
            <IconButton icon="file" label="Добавить проект" action={() => open('Добавить проект')} className="quick-control" />
          </form>
          <div role="status" className={status ? 'status-pill self-center' : 'sr-only'}>{status}</div>
        </main>
      </div>

      <Dialog open={Boolean(panel)} onOpenChange={(isOpen) => { if (!isOpen) setPanel('') }} hasCloseButton
        aria-labelledby="panel-title" className="glass-dialog" maxWidth="s">
        <Dialog.Header id="panel-title" caption={panel} />
        <Dialog.Body>
          {draftLabel ? <form id="panel-form" onSubmit={submitPanel} className="grid gap-3">
            <Text as="label" htmlFor="panel-value">{draftLabel}</Text>
            <TextInput value={draft} onUpdate={setDraft} size="l" type={numeric ? 'number' : panel === 'Добавить ссылку' ? 'url' : 'text'}
              controlProps={{ id: 'panel-value', required: true, min: numeric ? 0 : undefined, max: panel === 'Трудозатраты' ? 31 : numeric ? 100 : undefined, step: panel === 'Загрузка на проекте' ? '0.1' : undefined }} />
            {panel === 'Добавить ссылку' && status.startsWith('Введите адрес') && <Text role="alert">{status}</Text>}
          </form> : panel === 'Проекты' || panel === 'Все разделы' ? <div className="grid gap-2">
            {(panel === 'Проекты' ? projects : [...sections.map(({ title }) => title), 'Настройки', 'Справка', 'Профиль']).map((item, index) => <Button key={`${item}-${index}`} view="outlined" width="max" onClick={() => open(item)}>{item}</Button>)}
          </div> : panel === 'Сообщения' || panel === 'Уведомления' ? <div className="grid gap-3">
            {messages.length ? messages.map((message, index) => <Card key={index} view="outlined" className="glass-card p-3">
              <Text as="p" variant="body-2" color="secondary">{message.audience}</Text>
              {message.parts.map(({ html }, i) => <div key={i} className="wrap-anywhere">{html}</div>)}
            </Card>) : <Text as="p">{panel === 'Сообщения' ? 'Сообщений пока нет.' : 'Новых уведомлений нет.'}</Text>}
          </div> : panel === 'Аналитика по активности' ? <Activity /> : panel === 'Запрос' ?
            <><Text as="p" className="wrap-anywhere">{request}</Text><Text as="p" color="secondary">Запрос не отправлен: помощник работает в режиме прототипа.</Text></> :
            <Text as="p">{descriptions[panel] ?? (projects.includes(panel) ? `Рабочая область проекта «${panel}».` : '')}</Text>}
        </Dialog.Body>
        {draftLabel && <Dialog.Footer>
          <div className="flex justify-end gap-2">
            <Button view="flat" onClick={() => setPanel('')}>Отмена</Button>
            <Button view="action" type="submit" form="panel-form">Сохранить</Button>
          </div>
        </Dialog.Footer>}
      </Dialog>
    </ThemeProvider>
  )
}
