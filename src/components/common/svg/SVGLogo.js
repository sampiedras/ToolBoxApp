import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from '@hooks/useTheme';

const SVGLogo = props => {
  const { theme } = useTheme();
  const bgColor = theme.surface;
  const borderColor = theme.inputBorder;
  const playColor = theme.primary;

  return (
    <Svg
      width={80}
      height={80}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M12 .5h56C74.351.5 79.5 5.649 79.5 12v56c0 6.351-5.149 11.5-11.5 11.5H12C5.649 79.5.5 74.351.5 68V12C.5 5.649 5.649.5 12 .5"
        fill={bgColor}
      />
      <Path
        d="M12 .5h56C74.351.5 79.5 5.649 79.5 12v56c0 6.351-5.149 11.5-11.5 11.5H12C5.649 79.5.5 74.351.5 68V12C.5 5.649 5.649.5 12 .5Z"
        stroke={borderColor}
      />
      <Path
        d="M40 20.031q4.125 0 7.688 1.594a18.6 18.6 0 0 1 6.374 4.313 18.6 18.6 0 0 1 4.313 6.375q1.594 3.562 1.594 7.687t-1.594 7.781q-1.5 3.562-4.312 6.375-2.72 2.719-6.376 4.313-3.561 1.5-7.687 1.5-4.125 0-7.781-1.5a22.1 22.1 0 0 1-6.375-4.313q-2.719-2.813-4.313-6.375-1.5-3.656-1.5-7.781t1.5-7.687q1.594-3.657 4.313-6.376 2.813-2.812 6.375-4.312 3.656-1.594 7.781-1.594M35.031 49 49 40l-13.969-9z"
        fill={playColor}
      />
    </Svg>
  );
};
export default SVGLogo;
