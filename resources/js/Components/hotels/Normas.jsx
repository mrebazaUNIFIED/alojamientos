import React, { useState } from 'react'
import { MdOutlineLogin, MdOutlineLogout, MdOutlinePets } from 'react-icons/md'
import { BsInfoCircle, BsPersonBoundingBox } from 'react-icons/bs'
import { LuBaby } from 'react-icons/lu'
import { MdKingBed } from 'react-icons/md'

const ROWS = [
  {
    id: 'entrada',
    icon: <MdOutlineLogin size={22} className="text-gray-700" />,
    label: 'Entrada',
    content: (
      <div className="text-sm text-gray-700 space-y-1">
        <p>De las 13:00 a las 0:00</p>
        <p className="text-gray-500">
          Los clientes deben mostrar un documento de identidad con fotografía y una
          tarjeta de crédito en el momento de hacer el check-in
        </p>
      </div>
    ),
  },
  {
    id: 'salida',
    icon: <MdOutlineLogout size={22} className="text-gray-700" />,
    label: 'Salida',
    content: (
      <div className="text-sm text-gray-700">
        <p>De las 11:30 a las 12:30</p>
      </div>
    ),
  },
  {
    id: 'cancelacion',
    icon: <BsInfoCircle size={20} className="text-gray-700" />,
    label: 'Cancelación / prepago',
    content: (
      <div className="text-sm text-gray-700 space-y-1">
        <p>
          Las condiciones de cancelación y de pago por adelantado pueden variar según
          el tipo de alojamiento.{' '}
          <a href="#" className="text-blue-600 underline hover:text-blue-800">
            Introduce las fechas de tu estancia
          </a>{' '}
          y consulta las condiciones de la opción que quieres reservar.
        </p>
      </div>
    ),
  },
  {
    id: 'ninos',
    icon: <LuBaby size={22} className="text-gray-700" />,
    label: 'Camas para niños',
    content: (
      <div className="text-sm text-gray-700 space-y-3">
        <div>
          <p className="font-semibold text-gray-800 mb-2">Condiciones para estancias con niños</p>
          <p className="text-gray-600 mb-1">Se pueden alojar niños de cualquier edad.</p>
          <p className="text-gray-600 mb-1">Los niños a partir de 7 años pagan como adultos en este alojamiento.</p>
          <p className="text-gray-600">
            Para ver la información correcta sobre precios y ocupación, añade a la búsqueda
            el número de niños con los que viajas y sus edades.
          </p>
        </div>

        <div>
          <p className="font-semibold text-gray-800 mb-2">Condiciones sobre cunas y camas supletorias</p>

          {/* 0 - 2 años */}
          <div className="border border-gray-200 rounded mb-2 overflow-hidden">
            <div className="bg-gray-50 px-3 py-2 text-xs font-medium text-gray-600 border-b border-gray-200">
              0 - 2 años
            </div>
            <div className="flex items-center justify-between px-3 py-2">
              <span className="flex items-center gap-2 text-gray-700 text-sm">
                <MdKingBed size={18} className="text-gray-500" />
                Cuna a petición
              </span>
              <span className="text-sm text-gray-700">US$30 por niño y noche</span>
            </div>
          </div>

          {/* Más de 3 años */}
          <div className="border border-gray-200 rounded mb-3 overflow-hidden">
            <div className="bg-gray-50 px-3 py-2 text-xs font-medium text-gray-600 border-b border-gray-200">
              Más de 3 años
            </div>
            <div className="flex items-center justify-between px-3 py-2">
              <span className="flex items-center gap-2 text-gray-700 text-sm">
                <MdKingBed size={18} className="text-gray-500" />
                Cama supletoria a petición
              </span>
              <span className="text-sm text-gray-700">US$30 por persona y noche</span>
            </div>
          </div>

          <p className="text-gray-500 text-xs mb-1">
            El precio de las cunas y las camas supletorias no está incluido en el precio total y
            se tiene que pagar por separado durante la estancia.
          </p>
          <p className="text-gray-500 text-xs mb-1">
            El número de camas supletorias y cunas permitido depende de la opción que
            escojas. Consulta la opción que has escogido para saber más.
          </p>
          <p className="text-gray-500 text-xs">
            Todas las cunas y camas supletorias están sujetas a disponibilidad.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'edad',
    icon: <BsPersonBoundingBox size={20} className="text-gray-700" />,
    label: 'No hay restricción por edad',
    content: (
      <div className="text-sm text-gray-700">
        <p>No hay edad mínima para el check-in</p>
      </div>
    ),
  },
  {
    id: 'mascotas',
    icon: <MdOutlinePets size={22} className="text-gray-700" />,
    label: 'Mascotas',
    content: (
      <div className="text-sm text-gray-700">
        <p>No se admiten.</p>
      </div>
    ),
  },
]

export const Normas = () => {
  return (
    <div className="font-sans">
      <p className="font-bold text-3xl text-gray-900 mb-1">Normas de la casa</p>
      <p className="text-gray-500 text-sm mb-6">
        BTH Hotel – Boutique Concept acepta peticiones especiales. ¡Añádelas en el siguiente paso!
      </p>

      <div className="border border-gray-200 rounded-lg overflow-hidden divide-y divide-gray-200">
        {ROWS.map((row) => (
          <div key={row.id} className="flex gap-6 px-5 py-4 hover:bg-gray-50 transition-colors">
            {/* Columna izquierda: ícono + label */}
            <div className="flex items-start gap-2 w-52 flex-shrink-0 pt-0.5">
              <span className="flex-shrink-0 mt-0.5">{row.icon}</span>
              <span className="text-sm font-semibold text-gray-800 leading-snug">{row.label}</span>
            </div>

            {/* Columna derecha: contenido */}
            <div className="flex-1 min-w-0">{row.content}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Normas