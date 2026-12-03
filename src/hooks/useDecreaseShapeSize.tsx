import { useMediaQuery } from 'react-responsive'
import { useEffect, useState } from 'react'

const useDecreaseShapeSize = () => {
	const isSmallDesktop = useMediaQuery({ query: '(max-width: 1280px)' })
	const isWideScreenWithSmallHeight = useMediaQuery({
		query: '(max-height: 1080px) and (min-width:1281px)',
	})
	const [isDecreaseShapeSize, setIDecreaseShapeSize] = useState(false)

	useEffect(() => {
		// Intentionally set after mount so SSR and hydration render the same value
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setIDecreaseShapeSize(isSmallDesktop || isWideScreenWithSmallHeight)
	}, [isSmallDesktop, isWideScreenWithSmallHeight])

	return isDecreaseShapeSize
}

export default useDecreaseShapeSize
