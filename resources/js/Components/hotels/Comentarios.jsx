import React, { useState } from 'react'
import { FiX, FiPlus, FiThumbsUp, FiThumbsDown, FiSearch, FiChevronDown } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa'
import { BsEmojiSmile, BsEmojiFrown } from 'react-icons/bs'
import { MdOutlineKingBed, MdOutlineNightsStay, MdOutlinePerson } from 'react-icons/md'
import { Drawer, Select, MenuItem, FormControl } from '@mui/material'

const BLUE = '#003580'
const BLUE_LIGHT = '#1a73b5'

// ── Datos ──────────────────────────────────────────────────────────────
const categorias = [
  { label: 'Personal',               score: 9.0 },
  { label: 'Instalaciones y servicios', score: 8.5 },
  { label: 'Limpieza',               score: 8.9 },
  { label: 'Confort',                score: 8.8 },
  { label: 'Relación calidad-precio',score: 8.1 },
  { label: 'Ubicación',              score: 8.8 },
  { label: 'WiFi gratis',            score: 8.7 },
]

const temas = ['Desayuno', 'Ubicacion', 'Cama', 'Gimnasio', 'Habitacion']

const reseñasResumen = [
  {
    nombre: 'Saori',
    pais: '🇵🇪 Perú',
    texto: '"Amo venir al BTH, siempre todo está impecable, la vibra super moderna y relajante. Ahora está el bar Rosa Mezcal en el primer piso y nos divertimos muchísimo. ¡Excelente todo!"',
    avatar: 'S',
    color: '#7c3aed',
  },
  {
    nombre: 'Alberto',
    pais: '🇦🇷 Argentina',
    texto: '"El hotel es muy tranquilo, las habitaciones son silenciosas y está muy bien arreglado. Las camas, y el desayuno excelente. La atención es de primera."',
    avatar: 'A',
    color: '#0369a1',
  },
  {
    nombre: 'Pui',
    pais: '🇵🇪 Perú',
    texto: '"Perdonal Habitación ejecutiva con jacuci y sauna vapor en la ducha"',
    avatar: 'P',
    color: '#059669',
  },
]

const reseñasCompletas = [
  {
    nombre: 'Karina',
    pais: '🇵🇪 Perú',
    avatar: 'K',
    color: '#7c3aed',
    fecha: '19 de febrero de 2026',
    titulo: 'Todo ok',
    habitacion: 'Habitación Doble Superior',
    noches: '1 noche · febrero de 2026',
    tipo: 'Persona que viaja sola',
    tema: 'Desayuno',
    positivo: null,
    negativo: 'Poner mesas para atención del bufet al costado del estacionamiento',
    score: 8.0,
  },
  {
    nombre: 'Galdos',
    pais: '🇵🇪 Perú',
    avatar: 'G',
    color: '#b45309',
    fecha: '16 de febrero de 2026',
    titulo: 'Publicidad engañosa.',
    habitacion: 'Habitación Clásica',
    noches: '2 noches · febrero de 2026',
    tipo: 'Pareja',
    tema: 'Habitacion',
    positivo: 'La atención del personal es excelente.',
    negativo: 'La habitación no corresponde a lo que se muestra en las fotos.',
    score: 6.0,
  },
  {
    nombre: 'María',
    pais: '🇵🇪 Perú',
    avatar: 'M',
    color: '#be185d',
    fecha: '10 de febrero de 2026',
    titulo: 'Muy buena experiencia',
    habitacion: 'Loft Business',
    noches: '3 noches · febrero de 2026',
    tipo: 'Viaje de negocios',
    tema: 'Ubicacion',
    positivo: 'Ubicación céntrica, habitación espaciosa y muy limpia.',
    negativo: null,
    score: 9.2,
  },
]

// ── Sub-componentes ────────────────────────────────────────────────────
const ScoreBadge = ({ score, size = 'md' }) => {
  const sizes = size === 'lg'
    ? 'text-xl font-bold px-3 py-2 rounded-lg'
    : 'text-sm font-bold px-2 py-1 rounded'
  return (
    <span className={`text-white ${sizes}`} style={{ backgroundColor: BLUE }}>
      {score.toFixed(1)}
    </span>
  )
}

const Avatar = ({ nombre, color, size = 36 }) => (
  <div
    className="flex-shrink-0 rounded-full flex items-center justify-center font-bold text-white"
    style={{ width: size, height: size, backgroundColor: color, fontSize: size * 0.4 }}
  >
    {nombre[0]}
  </div>
)

const BarScore = ({ score }) => (
  <div className="flex items-center gap-2 mt-1">
    <div className="flex-1 h-1.5 rounded-full bg-gray-200 overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${(score / 10) * 100}%`, backgroundColor: BLUE }}
      />
    </div>
  </div>
)

const TemaChip = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-1 px-3 py-1.5 rounded-full border text-sm transition-all duration-150 ${
      active
        ? 'border-blue-700 bg-blue-50 text-blue-800 font-medium'
        : 'border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
    }`}
  >
    <FiPlus size={13} />
    {label}
  </button>
)

// ── Drawer de reseñas ─────────────────────────────────────────────────
const ReseñasDrawer = ({ open, onClose, property, reviews }) => {
  const [temasActivos, setTemasActivos] = useState([])
  const [filtroCliente, setFiltroCliente] = useState('Todos (906)')
  const [filtroPunt, setFiltroPunt] = useState('Todas (906)')
  const [filtroIdioma, setFiltroIdioma] = useState('Todos (906)')
  const [filtroEpoca, setFiltroEpoca] = useState('Todas (906)')

  const toggleTema = (t) =>
    setTemasActivos((prev) => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t])

  const selectSx = {
    fontSize: 13,
    '.MuiOutlinedInput-notchedOutline': { borderColor: '#d1d5db' },
    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#9ca3af' },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: BLUE_LIGHT },
    '.MuiSelect-select': { py: '6px', px: '10px' },
  }

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: { width: { xs: '100%', sm: 680 }, p: 0, overflowX: 'hidden' },
      }}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between px-6 py-4 border-b border-gray-200 flex-shrink-0">
          <div>
            <p className="font-bold text-lg text-gray-900 leading-snug">
              Comentarios de clientes sobre {property.name}
            </p>
            <p className="text-xs text-green-600 font-medium mt-1">
              Nuestro objetivo: comentarios 100% reales ⓘ
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-4 p-1.5 rounded-full hover:bg-gray-100 transition-colors text-gray-500"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">

          {/* Score global */}
          <div className="flex items-center gap-3">
            <ScoreBadge score={parseFloat(property.avg_rating) || 0} size="lg" />
            <div>
              <p className="font-bold text-gray-900">{property.avg_rating >= 8 ? 'Muy bien' : 'Aceptable'}</p>
              <p className="text-sm text-gray-500">{property.total_reviews} comentarios</p>
            </div>
          </div>

          {/* Categorías */}
          <div>
            <p className="font-semibold text-gray-800 mb-3">Categorías:</p>
            <div className="grid grid-cols-3 gap-x-8 gap-y-3">
              {categorias.map((c) => (
                <div key={c.label}>
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm text-gray-700">{c.label}</span>
                    <span className="text-sm font-semibold text-gray-800 ml-2">{c.score.toFixed(1)}</span>
                  </div>
                  <BarScore score={c.score} />
                </div>
              ))}
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Filtros */}
          <div>
            <p className="font-semibold text-gray-800 mb-3">Filtros</p>
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: 'Tipos de cliente', val: filtroCliente, set: setFiltroCliente },
                { label: 'Puntuaciones',     val: filtroPunt,    set: setFiltroPunt },
                { label: 'Idiomas',          val: filtroIdioma,  set: setFiltroIdioma },
                { label: 'Época del año',    val: filtroEpoca,   set: setFiltroEpoca },
              ].map((f) => (
                <div key={f.label}>
                  <p className="text-xs text-gray-500 mb-1">{f.label}</p>
                  <FormControl fullWidth size="small">
                    <Select value={f.val} onChange={(e) => f.set(e.target.value)} sx={selectSx}>
                      <MenuItem value={f.val} sx={{ fontSize: 13 }}>{f.val}</MenuItem>
                    </Select>
                  </FormControl>
                </div>
              ))}
            </div>
          </div>

          {/* Temas */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Elige los temas de los comentarios:</p>
            <div className="flex flex-wrap gap-2">
              {temas.map((t) => (
                <TemaChip
                  key={t}
                  label={t}
                  active={temasActivos.includes(t)}
                  onClick={() => toggleTema(t)}
                />
              ))}
              <button className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-gray-300 text-sm text-gray-700 hover:bg-gray-50">
                <FiSearch size={13} /> Ver más
              </button>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Lista reseñas */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="font-semibold text-gray-900">Comentarios de clientes</p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">Ordenar comentarios por:</span>
                <FormControl size="small">
                  <Select defaultValue="relevantes" sx={{ ...selectSx, minWidth: 180 }}>
                    <MenuItem value="relevantes" sx={{ fontSize: 13 }}>Más relevantes primero</MenuItem>
                    <MenuItem value="recientes" sx={{ fontSize: 13 }}>Más recientes primero</MenuItem>
                    <MenuItem value="puntuacion" sx={{ fontSize: 13 }}>Mayor puntuación</MenuItem>
                  </Select>
                </FormControl>
              </div>
            </div>

            <div className="space-y-5">
              {reviews.map((r, i) => (
                <div key={i} className="border border-gray-200 rounded-xl p-4 hover:shadow-sm transition-shadow">
                  <div className="flex gap-4">
                    {/* Columna izq: usuario */}
                    <div className="w-44 flex-shrink-0 space-y-2">
                      <div className="flex items-center gap-2">
                        <Avatar nombre={r.nombre} color={r.color} size={36} />
                        <div>
                          <p className="text-sm font-semibold text-gray-900 leading-none">{r.nombre}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{r.pais}</p>
                        </div>
                      </div>
                      <div className="space-y-1 text-xs text-gray-500 pt-1">
                        <div className="flex items-center gap-1.5">
                          <MdOutlineKingBed size={14} />
                          <span>{r.habitacion}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MdOutlineNightsStay size={14} />
                          <span>{r.noches}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MdOutlinePerson size={14} />
                          <span>{r.tipo}</span>
                        </div>
                      </div>
                    </div>

                    {/* Columna der: reseña */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <p className="text-xs text-gray-400 mb-0.5">Fecha del comentario: {r.fecha}</p>
                          <p className="font-bold text-gray-900">{r.titulo}</p>
                        </div>
                        <ScoreBadge score={r.score} />
                      </div>

                      {r.tema && (
                        <span className="inline-block text-xs border border-gray-300 rounded-full px-2 py-0.5 text-gray-600 mb-2">
                          {r.tema}
                        </span>
                      )}

                      {r.positivo && (
                        <div className="flex items-start gap-2 text-sm text-gray-700 mb-1">
                          <BsEmojiSmile size={15} className="text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{r.positivo}</span>
                        </div>
                      )}
                      {r.negativo && (
                        <div className="flex items-start gap-2 text-sm text-gray-700">
                          <BsEmojiFrown size={15} className="text-red-400 flex-shrink-0 mt-0.5" />
                          <span>{r.negativo}</span>
                        </div>
                      )}

                      <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-100">
                        <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors">
                          <FiThumbsUp size={13} /> Útil
                        </button>
                        <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-red-500 transition-colors">
                          <FiThumbsDown size={13} /> Poco útil
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Drawer>
  )
}

// ── Componente principal ───────────────────────────────────────────────
export const Comentarios = ({ property }) => {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [temasActivos, setTemasActivos] = useState([])

  const realReviews = property?.reviews?.map(r => ({
    nombre: r.user_name || 'Huésped',
    pais: '🇵🇪 Perú',
    avatar: (r.user_name || 'H')[0],
    color: '#7c3aed',
    fecha: new Date(r.created_at).toLocaleDateString(),
    titulo: 'Comentario',
    habitacion: 'Habitación estándar',
    noches: '1 noche',
    tipo: 'Huésped',
    tema: null,
    positivo: r.comment,
    negativo: null,
    score: parseFloat(r.rating),
  })) || [];

  const displayReviews = realReviews.length > 0 ? realReviews : reseñasCompletas;

  const toggleTema = (t) =>
    setTemasActivos((prev) => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t])

  return (
    <div className="font-sans">
      <p className="font-bold text-2xl text-gray-900 mb-3">Comentarios de los clientes</p>

      {/* Score + link */}
      <div className="flex items-center gap-3 mb-5">
        <ScoreBadge score={parseFloat(property.avg_rating) || 0} size="lg" />
        <span className="font-semibold text-gray-800">
            {property.avg_rating >= 8 ? 'Muy bien' : 'Aceptable'}
        </span>
        <span className="text-gray-400">·</span>
        <span className="text-sm text-gray-600">{property.total_reviews} comentarios</span>
        <button
          onClick={() => setDrawerOpen(true)}
          className="text-sm font-medium hover:underline ml-1"
          style={{ color: BLUE_LIGHT }}
        >
          Leer comentarios positivos y negativos
        </button>
      </div>

      {/* Categorías */}
      <p className="font-semibold text-gray-800 mb-3">Categorías:</p>
      <div className="grid grid-cols-3 gap-x-10 gap-y-3 mb-6">
        {categorias.map((c) => (
          <div key={c.label}>
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-gray-700">{c.label}</span>
              <span className="text-sm font-semibold text-gray-800">{c.score.toFixed(1)}</span>
            </div>
            <BarScore score={c.score} />
          </div>
        ))}
      </div>

      {/* Temas */}
      <p className="font-semibold text-gray-800 mb-2">Elige los temas de los comentarios:</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {temas.map((t) => (
          <TemaChip
            key={t}
            label={t}
            active={temasActivos.includes(t)}
            onClick={() => toggleTema(t)}
          />
        ))}
      </div>

      {/* Reseñas resumen */}
      <p className="font-semibold text-gray-800 mb-3">Lo que más gustó a otros clientes:</p>
      <div className="grid grid-cols-3 gap-4 mb-6">
        {reseñasResumen.map((r, i) => (
          <div key={i} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-3">
              <Avatar nombre={r.nombre} color={r.color} size={36} />
              <div>
                <p className="text-sm font-semibold text-gray-900 leading-none">{r.nombre}</p>
                <p className="text-xs text-gray-500 mt-0.5">{r.pais}</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed line-clamp-4">{r.texto}</p>
            <button
              onClick={() => setDrawerOpen(true)}
              className="text-sm font-medium mt-2 hover:underline"
              style={{ color: BLUE_LIGHT }}
            >
              Más info
            </button>
          </div>
        ))}
      </div>

      {/* Botón inferior */}
      <button
        onClick={() => setDrawerOpen(true)}
        className="border border-blue-700 text-blue-700 text-sm font-medium px-5 py-2.5 rounded hover:bg-blue-50 transition-colors"
      >
        Leer comentarios positivos y negativos
      </button>

      {/* Drawer */}
      <ReseñasDrawer 
        open={drawerOpen} 
        onClose={() => setDrawerOpen(false)} 
        property={property}
        reviews={displayReviews} 
      />
    </div>
  )
}

export default Comentarios