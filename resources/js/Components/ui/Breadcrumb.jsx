import React from 'react'
import { FiChevronRight } from 'react-icons/fi'

export const Breadcrumb = ({ items }) => {
  // items: [{ label: 'Inicio', href: '/' }, { label: 'Perú', href: '/peru' }, ...]
  // El último item es la página actual (sin link)
  return (
    <nav className="flex items-center flex-wrap gap-0.5 text-sm text-gray-500">
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        return (
          <React.Fragment key={index}>
            {isLast ? (
              <span className="text-gray-700 font-medium truncate max-w-xs">{item.label}</span>
            ) : (
              <a
                href={item.href}
                className="hover:text-blue-600 hover:underline transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            )}
            {!isLast && (
              <FiChevronRight size={14} className="text-gray-400 flex-shrink-0" />
            )}
          </React.Fragment>
        )
      })}
    </nav>
  )
}

export default Breadcrumb