import { useDispatch, useSelector } from 'react-redux';
import { selectAnyLoading, selectGlobalError } from '../app/globalSelectors';
import { clearStatus }     from '../features/product/productSlice';
import { clearCartStatus } from '../features/cart/cartSlice';
import Spinner      from './Spinner';
import ErrorMessage from './ErrorMessage';

function GlobalFeedback() {
    const dispatch  = useDispatch();
    const loading   = useSelector(selectAnyLoading);
    const error     = useSelector(selectGlobalError);

    const handleDismiss = () => {
        dispatch(clearStatus());
        dispatch(clearCartStatus());
    };

    return (
        <>
            {loading && <Spinner />}
            {error   && (
                <div style={styles.errorBar}>
                    <ErrorMessage message={error} onDismiss={handleDismiss} />
                </div>
            )}
        </>
    );
}

const styles = {
    errorBar: {
        position:  'fixed',
        bottom:    '1.5rem',
        left:      '50%',
        transform: 'translateX(-50%)',
        zIndex:    9998,
        minWidth:  '360px',
        maxWidth:  '600px',
    },
};

export default GlobalFeedback;