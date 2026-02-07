import axios from "axios";
import { traceAxios } from "unnbound-logger-sdk";

/**
 * A singleton, pre-configured instance of Axios.
 *
 * This instance automatically handles distributed tracing and structured logging
 * for all outgoing HTTP requests.
 *
 * All parts of the workflow should use this instance for making external HTTP calls.
 */
export default traceAxios(axios.create());
