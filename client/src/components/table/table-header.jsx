import {useTranslation} from 'react-i18next'

function TableHeader({headers}) {
  const {t} = useTranslation()

  return (
    <thead>
      <tr>
        {headers.map((header) => (
          <th key={header}>
            {t(`tableHeader.${header}`)}
          </th>
        ))}
      </tr>
    </thead>
  )
}

export default TableHeader