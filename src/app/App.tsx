import { Providers } from './Providers';
import RootNavigator from '../navigation/RootNavigator';

const App = () => {
  return (
    <Providers>
      <RootNavigator />
    </Providers>
  );
};

export default App;
