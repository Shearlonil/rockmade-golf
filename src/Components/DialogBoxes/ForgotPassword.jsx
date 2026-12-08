import { useRef, useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { PinInput } from 'rsuite';
import { RiMailLine } from "react-icons/ri";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from 'react-toastify';

import ErrorMessage from '../ErrorMessage';
import { ThreeDotLoading } from '../react-loading-indicators/Indicator';
import handleErrMsg from '../../Utils/error-handler';
import { useAuth } from '../../app-context/auth-context';

const ForgotPassword = ({ show, handleClose, resetPassword }) => {
    const controllerRef = useRef(new AbortController());
    const { passwordResetOTP } = useAuth();

    const schema = yup.object().shape({
        email: yup
            .string()
            .email("A valid email format is required")
            .required("Email is required"),
    });

    // Yup Integration with "react-hook-form"
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });
    
    const [networkRequest, setNeworkRequest] = useState(false);
    const [msg, setMsg] = useState(null);
    const [email, setEmail] = useState(null);

    const onSubmit = async (data) => {
        try {
            controllerRef.current = new AbortController();
            setNeworkRequest(true);
            setMsg(null);
            setEmail(data.email);
            const response = await passwordResetOTP(controllerRef.current.signal, data);
            setMsg("OTP sent. Please check your mail");
            setNeworkRequest(false);
        } catch (ex) {
            if (ex.name === 'AbortError' || ex.name === 'CanceledError') {
                // Request was intentionally aborted, handle silently
                return;
            }
            setNeworkRequest(false);
            toast.error(handleErrMsg(ex).msg);
        }
    };

    const resetPin = async (pin) => {
        try {
            setNeworkRequest(true);
            await resetPassword({ email, pin });
        } catch (error) {
            // do nothing. Dont close this modal if error
        }
        setNeworkRequest(false);
    }

    return (
        <Modal backdrop='static' show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Reset Password</Modal.Title>
            </Modal.Header>
            <Modal.Body className='d-flex flex-column gap-3'>
                <div>
                    <p className='text-primary fw-bold'>A 6 digit pin will be sent to the email you provide for a reset</p>
                    <label className="form-label fw-bold">Email Address</label>
                    <div className="input-group mb-1">
                        <span className="input-group-text bg-light">
                            <RiMailLine size={18} />
                        </span>
                        <input 
                            type="email" 
                            className="form-control"  
                            placeholder="Enter your email"
                            {...register("email")}
                        />
                    </div>
                    <ErrorMessage source={errors.email} />
                </div>

                <Button type="submit" className="btn custom-btn" onClick={handleSubmit(onSubmit)} disabled={networkRequest}>
                    { networkRequest && <ThreeDotLoading color="#fbfafaff" size="medium" textColor="#f78419" /> }
                    { !networkRequest && `Requst OTP` }
                </Button>
                <div className="d-flex gap-1 mt-1 flex-column align-items-center justify-content-center">
                    <PinInput otp length={6} onComplete={resetPin} />
                    <p>Enter PIN</p>
                </div>
            </Modal.Body>
            <Modal.Footer className='d-flex justify-content-start'>
                <ErrorMessage source={ {message: msg} } />
            </Modal.Footer>
        </Modal>
    )
}

export default ForgotPassword;
