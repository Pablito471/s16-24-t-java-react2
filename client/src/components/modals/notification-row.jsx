import { useTranslation } from 'react-i18next'

function NotificationRow({toTranslate, notDouble}) {

  const { t } = useTranslation()

  return (
    <>
      <p>
        {t(toTranslate)}
      </p>
      <input type="checkbox" />
      {notDouble ? null : <input type="checkbox" />}
    </>
  )
}

export default NotificationRow